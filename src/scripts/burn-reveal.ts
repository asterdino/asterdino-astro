/**
 * The burn reveal: a map's land burns into being from the top down, like a
 * sheet of paper burning in reverse (MarketsGlobe's `burn`).
 *
 * Markup: a root [data-burn="dark" | "light"] (the surface it burns on)
 * holding a canvas [data-burn-canvas] laid over the map, and the land path
 * it names in data-burn-path (a CSS selector inside the root). The canvas
 * carries a CSS animation (the clock): its delay and duration are the
 * burn's, and its progress, read every frame, moves the fire, so CSS keeps
 * the page's timing in one place. While CSS holds the clock paused (the
 * map not yet in view) nothing draws; it looks again every so often.
 *
 * How it burns (WebGL):
 *  - Once, a field is drawn: for each pixel, when the fire reaches it. It is
 *    its height down the map, bowed so the middle catches first, plus
 *    domain-warped fractal noise, so the front runs ahead in tongues, lags
 *    in bays, leaves islands and joins them up; its shape never repeats.
 *  - Every frame the front moves down the field. Behind it the land shows,
 *    drawn from the same path and gradient as the SVG; on the front a thin
 *    white-hot line that flickers, a glow cooling off behind it, embers
 *    winking out in the fresh land and a soft halo. Land burns brighter
 *    than open sea. The fire dies out toward the map's faded foot, and
 *    dies down over the last part of the burn.
 *  - Its colours are the root's --burn-hot, --burn-warm and --burn-cool;
 *    --burn-sea is how much open sea burns, as a share of the land.
 *  - On a dark surface the fire is light added over the map; on a light
 *    one it's paint laid over it (light added to white wouldn't show).
 *
 * When the clock ends the root gets data-burn-state="done": the canvas goes
 * and the SVG land shows (it looks the same). Reduced motion, no WebGL or
 * any failure: "done" at once, so the land just shows.
 */
import { prefersReducedMotion } from './utils';

/** The field: noise scale (CSS px per unit), how far the noise pushes the
    front up or down (in map heights) and how much later the sides catch */
const GRAIN = 230;
const RAGGED = 0.9;
const CURVE = 0.4;
/** The front runs between these field values: from just above the map to
    past the last land that shows (the land fades out toward the foot) */
const FRONT_START = -0.3;
const FRONT_END = 1.32;
/** Over the last part of the burn the fire dies down (share of it) */
const DIE_DOWN = 0.2;
/** While the clock waits, how often to look whether it runs (ms) */
const WAIT_CHECK = 200;
/** Pixel density cap */
const MAX_RATIO = 1.5;

const VERTEX = `
attribute vec2 aCorner;
varying vec2 vUv;
void main() {
  vUv = vec2(aCorner.x * 0.5 + 0.5, 0.5 - aCorner.y * 0.5);
  gl_Position = vec4(aCorner, 0.0, 1.0);
}`;

const NOISE = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}
float fbm(vec3 x) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 6; i++) {
    sum += amp * noise(x);
    x = x * 2.03 + vec3(1.7, 9.2, 3.1);
    amp *= 0.5;
  }
  return sum;
}`;

/** When the fire reaches each pixel, packed into two 8-bit channels */
const FIELD = `${NOISE}
varying vec2 vUv;
uniform vec2 uSize;
uniform float uGrain;
uniform float uRagged;
uniform float uCurve;
void main() {
  vec2 q = vUv * uSize / uGrain;
  vec2 warp = vec2(fbm(vec3(q, 1.3)), fbm(vec3(q + 5.2, 7.7)));
  float n = fbm(vec3(q + warp * 1.8, 3.1));
  float c = vUv.x - 0.5;
  float field = vUv.y + c * c * uCurve + (n - 0.5) * uRagged;
  float code = floor(clamp((field + 0.5) / 2.5, 0.0, 1.0) * 65535.0);
  float hi = floor(code / 256.0);
  gl_FragColor = vec4(hi / 255.0, (code - hi * 256.0) / 255.0, 0.0, 1.0);
}`;

const FRAME = `${NOISE}
varying vec2 vUv;
uniform sampler2D uField;
uniform sampler2D uLand;
uniform sampler2D uMask;
uniform vec2 uSize;
uniform vec2 uPixels;
uniform float uFront;
uniform float uTime;
uniform float uLife;
uniform float uSea;
uniform float uLight;
uniform vec3 uHot;
uniform vec3 uWarm;
uniform vec3 uCool;
void main() {
  vec2 px = vUv * uSize;
  vec4 stored = texture2D(uField, gl_FragCoord.xy / uPixels);
  float field = (floor(stored.r * 255.0 + 0.5) * 256.0 + floor(stored.g * 255.0 + 0.5)) / 65535.0 * 2.5 - 0.5;
  // How far the front has gone past this pixel, in CSS px
  float d = (uFront - field) * uSize.y;
  vec4 land = texture2D(uLand, vUv);
  float shown = smoothstep(0.0, 1.2, d);
  vec3 light = vec3(0.0);
  vec3 fire = vec3(0.0);
  float cover = 0.0;
  if (d > -60.0 && d < 320.0) {
    float fuel = mix(uSea, 1.0, texture2D(uMask, vUv).a);
    float flicker = 0.5 + 0.5 * noise(vec3(px / 18.0, uTime * 3.1));
    flicker = mix(flicker, 0.5 + 0.5 * noise(vec3(px / 70.0, uTime * 1.3 + 4.0)), 0.5);
    float line = exp(-abs(d) / 1.6);
    float glow = d > 0.0 ? exp(-d / 14.0) : exp(d / 4.0) * 0.5;
    // Embers: small round specks left glowing in the fresh land, winking
    // out as it cools (turned grid, two octaves, so they aren't square)
    vec2 turned = mat2(0.8, -0.6, 0.6, 0.8) * px;
    float speck = noise(vec3(turned / 4.0, uTime * 0.6)) * 0.65 + noise(vec3(turned / 1.7, uTime * 0.9 + 2.0)) * 0.35;
    float embers = d > 0.0 ? smoothstep(0.68, 0.86, speck) * exp(-d / 55.0) * (0.4 + 0.6 * flicker) : 0.0;
    float heat = (line * 1.1 + glow * 0.55) * (0.35 + 0.9 * flicker) * fuel + embers * fuel;
    float halo = exp(-abs(d) / 42.0) * 0.12 * fuel * (0.7 + 0.3 * flicker);
    float foot = 1.0 - smoothstep(0.55, 0.97, vUv.y);
    heat *= foot * uLife;
    halo *= foot * uLife;
    fire = mix(uCool, uWarm, smoothstep(0.08, 0.45, heat));
    fire = mix(fire, uHot, smoothstep(0.5, 1.1, heat));
    light = fire * min(heat, 1.4) + uCool * halo;
    cover = clamp(heat * 0.9 + halo * 1.2, 0.0, 1.0);
  }
  vec4 base = vec4(land.rgb * shown, land.a * shown);
  // Premultiplied. Dark: the fire's light added over the land. Light: the
  // fire laid over it like paint
  vec4 dark = vec4(base.rgb + light, base.a);
  vec4 paint = vec4(base.rgb * (1.0 - cover) + fire * cover, base.a * (1.0 - cover) + cover);
  gl_FragColor = mix(dark, paint, uLight);
}`;

type RGB = [number, number, number];

/** Any CSS colour as 0–255 channels and 0–1 alpha, through a 1px canvas */
const probe = (): ((color: string) => [number, number, number, number]) => {
  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  return (color) => {
    if (!context) return [0, 0, 0, 0];
    context.clearRect(0, 0, 1, 1);
    context.fillStyle = '#000';
    context.fillStyle = color;
    context.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = context.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  };
};

function compile(gl: WebGLRenderingContext, fragment: string): WebGLProgram | null {
  const program = gl.createProgram();
  const parts: [number, string][] = [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, fragment],
  ];
  if (!program) return null;
  for (const [type, source] of parts) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null;
    gl.attachShader(program, shader);
  }
  gl.bindAttribLocation(program, 0, 'aCorner');
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

function texture(gl: WebGLRenderingContext, unit: number): WebGLTexture | null {
  const tex = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, unit === 0 ? gl.NEAREST : gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, unit === 0 ? gl.NEAREST : gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return tex;
}

function setup(root: HTMLElement): void {
  const done = () => root.setAttribute('data-burn-state', 'done');
  const canvas = root.querySelector<HTMLCanvasElement>('[data-burn-canvas]');
  const path = root.querySelector<SVGPathElement>(root.dataset.burnPath ?? '');
  const svg = path?.ownerSVGElement;
  const clock = canvas?.getAnimations()[0];
  if (!canvas || !path || !svg || !clock || prefersReducedMotion()) return done();

  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false });
  const fieldProgram = gl && compile(gl, FIELD);
  const frameProgram = gl && compile(gl, FRAME);
  if (!gl || !fieldProgram || !frameProgram) return done();

  const color = probe();
  const style = getComputedStyle(root);
  const rgb = (name: string): RGB => {
    const [r, g, b] = color(style.getPropertyValue(name).trim());
    return [r / 255, g / 255, b / 255];
  };
  const hot = rgb('--burn-hot');
  const warm = rgb('--burn-warm');
  const cool = rgb('--burn-cool');
  const sea = Number(style.getPropertyValue('--burn-sea')) || 0;
  const onLight = root.dataset.burn === 'light' ? 1 : 0;

  const quad = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quad);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const fieldTexture = texture(gl, 0);
  const landTexture = texture(gl, 1);
  const maskTexture = texture(gl, 2);
  const framebuffer = gl.createFramebuffer();

  let width = 0;
  let height = 0;
  let pixelsWide = 0;
  let pixelsHigh = 0;

  /** The land as the SVG draws it (its path and fade), and as a solid shape */
  const drawLand = () => {
    const ratio = pixelsWide / width;
    const box = canvas.getBoundingClientRect();
    const map = svg.getBoundingClientRect();
    const view = svg.viewBox.baseVal;
    const scale = (map.width / view.width) * ratio;
    const shape = new Path2D(path.getAttribute('d') ?? '');
    const paint = (solid: boolean) => {
      const art = document.createElement('canvas');
      art.width = pixelsWide;
      art.height = pixelsHigh;
      const context = art.getContext('2d');
      if (!context) return art;
      context.setTransform(
        scale,
        0,
        0,
        scale,
        (map.left - box.left) * ratio - view.x * scale,
        (map.top - box.top) * ratio - view.y * scale,
      );
      const gradient = svg.querySelector('linearGradient');
      if (solid || !gradient) {
        context.fillStyle = '#000';
      } else {
        const fill = context.createLinearGradient(
          0,
          Number(gradient.getAttribute('y1')),
          0,
          Number(gradient.getAttribute('y2')),
        );
        gradient.querySelectorAll('stop').forEach((stop) => {
          const stopStyle = getComputedStyle(stop);
          const [r, g, b, a] = color(stopStyle.stopColor);
          const alpha = a * Number(stopStyle.stopOpacity || 1);
          fill.addColorStop(Number(stop.getAttribute('offset')), `rgba(${r}, ${g}, ${b}, ${alpha})`);
        });
        context.fillStyle = fill;
      }
      context.fill(shape);
      return art;
    };

    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, landTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paint(false));
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, maskTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, paint(true));
  };

  /** Sizes the canvas, then draws the field and the land once */
  const resize = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, MAX_RATIO);
    pixelsWide = Math.max(1, Math.round(width * ratio));
    pixelsHigh = Math.max(1, Math.round(height * ratio));
    canvas.width = pixelsWide;
    canvas.height = pixelsHigh;

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, fieldTexture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, pixelsWide, pixelsHigh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, framebuffer);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, fieldTexture, 0);
    gl.viewport(0, 0, pixelsWide, pixelsHigh);
    gl.useProgram(fieldProgram);
    gl.uniform2f(gl.getUniformLocation(fieldProgram, 'uSize'), width, height);
    gl.uniform1f(gl.getUniformLocation(fieldProgram, 'uGrain'), GRAIN);
    gl.uniform1f(gl.getUniformLocation(fieldProgram, 'uRagged'), RAGGED);
    gl.uniform1f(gl.getUniformLocation(fieldProgram, 'uCurve'), CURVE);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    drawLand();

    gl.useProgram(frameProgram);
    const at = (name: string) => gl.getUniformLocation(frameProgram, name);
    gl.uniform1i(at('uField'), 0);
    gl.uniform1i(at('uLand'), 1);
    gl.uniform1i(at('uMask'), 2);
    gl.uniform2f(at('uSize'), width, height);
    gl.uniform2f(at('uPixels'), pixelsWide, pixelsHigh);
    gl.uniform3f(at('uHot'), ...hot);
    gl.uniform3f(at('uWarm'), ...warm);
    gl.uniform3f(at('uCool'), ...cool);
    gl.uniform1f(at('uSea'), sea);
    gl.uniform1f(at('uLight'), onLight);
  };

  const frontAt = gl.getUniformLocation(frameProgram, 'uFront');
  const timeAt = gl.getUniformLocation(frameProgram, 'uTime');
  const lifeAt = gl.getUniformLocation(frameProgram, 'uLife');
  const began = performance.now();
  let frame = 0;
  let drawnAt = -1;

  const draw = (now: number) => {
    const progress = Number(clock.effect?.getComputedTiming().progress ?? 0);
    const finished = clock.playState === 'finished';
    if (finished) {
      observer.disconnect();
      done();
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return;
    }
    // Before the clock starts, nothing has caught yet: draw that once
    if (progress > 0 || drawnAt < 0) {
      gl.viewport(0, 0, pixelsWide, pixelsHigh);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(frontAt, FRONT_START + (FRONT_END - FRONT_START) * progress);
      gl.uniform1f(timeAt, (now - began) / 1000);
      gl.uniform1f(lifeAt, Math.min(1, (1 - progress) / DIE_DOWN));
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      drawnAt = progress;
    }
    // CSS holds the clock until the map is in view: rest, and look again
    // now and then, until it runs
    frame = waiting()
      ? window.setTimeout(() => requestAnimationFrame(draw), WAIT_CHECK)
      : requestAnimationFrame(draw);
  };

  const waiting = () => getComputedStyle(canvas).animationPlayState === 'paused';

  const observer = new ResizeObserver(() => {
    if (canvas.clientWidth !== width || canvas.clientHeight !== height) {
      resize();
      drawnAt = -1;
    }
  });

  try {
    resize();
    observer.observe(canvas);
    frame = requestAnimationFrame(draw);
  } catch {
    cancelAnimationFrame(frame);
    done();
  }
}

export function initBurnReveal(): void {
  document.querySelectorAll<HTMLElement>('[data-burn]').forEach(setup);
}
