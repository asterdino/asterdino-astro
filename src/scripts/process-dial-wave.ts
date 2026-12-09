/**
 * The process dial's photo frame, drawn with WebGL (ProcessDial.astro).
 *
 * At rest it simply shows the current photo, cropped to fill the frame like
 * object-fit: cover. As the dial turns from one step to the next, the next
 * photo spreads out from the centre behind a rippling front, like a drop
 * landing in water:
 *  - the front is a ring growing from the centre, its edge roughened by
 *    noise so it never reads as a perfect circle
 *  - ripples ride the front and bend both photos, and a slow swell runs
 *    across the whole frame; both peak half-way and are gone at rest
 *  - the colour channels part along the ripples (a touch of chromatic
 *    aberration) and a thin accent light (--color-accent) traces the front
 *  - the old photo pushes in as it leaves, the new one settles out from a
 *    slight zoom
 * Everything follows the dial position, so scrolling back plays it in
 * reverse. A mouse over the frame stirs the surface with small rings.
 *
 * Resolves to null (and the photos crossfade instead) without WebGL or when
 * a photo fails to load.
 */
import { readToken } from './utils';

export interface Wave {
  /** Draw the frame for dial position f (0 = first photo, 1 = second…) */
  draw(f: number): void;
}

const VERTEX = /* glsl */ `
  attribute vec2 aPosition;
  varying vec2 vUv;
  void main() {
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(aPosition, 0.0, 1.0);
  }
`;

const FRAGMENT = /* glsl */ `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif

  varying vec2 vUv;
  uniform sampler2D uFrom;
  uniform sampler2D uTo;
  uniform vec2 uFromSize;
  uniform vec2 uToSize;
  uniform vec2 uRes;
  uniform float uProgress;
  uniform vec2 uPointer;
  uniform float uHover;
  uniform float uTime;
  uniform vec3 uTint;

  const float PI = 3.14159265;

  // object-fit: cover
  vec2 cover(vec2 uv, vec2 size) {
    float frame = uRes.x / uRes.y;
    float image = size.x / size.y;
    vec2 scale = frame > image ? vec2(1.0, image / frame) : vec2(frame / image, 1.0);
    return (uv - 0.5) * scale + 0.5;
  }

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  // one photo, its red and blue nudged apart by split
  vec3 photo(sampler2D tex, vec2 uv, vec2 size, vec2 split) {
    vec2 c = cover(uv, size);
    return vec3(texture2D(tex, c + split).r, texture2D(tex, c).g, texture2D(tex, c - split).b);
  }

  void main() {
    vec2 uv = vUv;
    float p = uProgress;
    float energy = sin(p * PI);

    vec2 aspect = vec2(uRes.x / uRes.y, 1.0);
    vec2 delta = (uv - 0.5) * aspect;
    float dist = length(delta);
    vec2 dir = delta / max(dist, 0.0001);

    // the front: starts just short of the centre, ends past the corners
    float reach = length(aspect * 0.5) + 0.2;
    float radius = mix(-0.2, reach, p);
    float edge = dist - radius + (noise(uv * 5.0 + p * 3.0) - 0.5) * 0.16;

    // ripples riding the front, and a slow swell across the frame
    float ripple = sin(edge * 34.0) * exp(-abs(edge) * 7.0) * energy;
    vec2 warp = dir / aspect * ripple * 0.022;
    warp += vec2(sin(uv.y * 8.0 + p * 7.0), cos(uv.x * 6.0 - p * 5.0)) * 0.008 * energy;

    // the cursor stirs the surface
    vec2 toPointer = (uv - uPointer) * aspect;
    float pointerDist = length(toPointer);
    float stir = sin(pointerDist * 48.0 - uTime * 4.0) * exp(-pointerDist * 7.0) * uHover;
    warp += toPointer / max(pointerDist, 0.0001) / aspect * stir * 0.006;

    vec2 split = dir / aspect * (0.002 + abs(ripple) * 0.008) * energy;

    vec3 from = photo(uFrom, (uv - 0.5) * (1.0 - 0.1 * p) + 0.5 + warp, uFromSize, split);
    vec3 to = photo(uTo, (uv - 0.5) * (0.9 + 0.1 * p) + 0.5 + warp * 1.5, uToSize, split);

    vec3 color = mix(from, to, smoothstep(0.015, -0.015, edge));
    color = mix(color, uTint, exp(-abs(edge) * 45.0) * energy * 0.3);
    gl_FragColor = vec4(color, 1.0);
  }
`;

/** Waits for a lazy photo to load (asking for it now) and decode */
async function ready(image: HTMLImageElement): Promise<void> {
  image.loading = 'eager';
  if (!image.complete) {
    await new Promise<void>((resolve, reject) => {
      image.addEventListener('load', () => resolve(), { once: true });
      image.addEventListener('error', () => reject(new Error('photo failed')), { once: true });
    });
  }
  await image.decode().catch(() => undefined);
  if (!image.naturalWidth) throw new Error('photo failed');
}

/** "#2f7ef7" → [r, g, b] in 0–1 */
function toRgb(value: string): [number, number, number] {
  const match = /^#([0-9a-f]{6})$/i.exec(value);
  if (!match) return [1, 1, 1];
  const n = parseInt(match[1], 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function compile(gl: WebGLRenderingContext, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

export async function createWave(
  canvas: HTMLCanvasElement,
  images: HTMLImageElement[],
  frame: HTMLElement,
): Promise<Wave | null> {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;

  try {
    await Promise.all(images.map(ready));
  } catch {
    return null;
  }

  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // one quad over the whole canvas
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'aPosition');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  // the photos, as they were picked from their srcset
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  const textures = images.map((image) => {
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    return texture;
  });
  const sizes = images.map((image) => [image.naturalWidth, image.naturalHeight]);

  const at = (name: string) => gl.getUniformLocation(program, name);
  const u = {
    from: at('uFrom'),
    to: at('uTo'),
    fromSize: at('uFromSize'),
    toSize: at('uToSize'),
    res: at('uRes'),
    progress: at('uProgress'),
    pointer: at('uPointer'),
    hover: at('uHover'),
    time: at('uTime'),
    tint: at('uTint'),
  };
  gl.uniform1i(u.from, 0);
  gl.uniform1i(u.to, 1);
  gl.uniform3fv(u.tint, toRgb(readToken('--color-accent', frame)));

  const last = textures.length - 1;
  const start = performance.now();
  let f = 0;
  let hover = 0;
  let hoverTarget = 0;
  let pointer: [number, number] = [0.5, 0.5];
  let lost = false;

  const paint = () => {
    if (lost) return;
    const from = Math.min(Math.max(Math.floor(f), 0), last);
    const to = Math.min(from + 1, last);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, textures[from]);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, textures[to]);
    gl.uniform2fv(u.fromSize, sizes[from]);
    gl.uniform2fv(u.toSize, sizes[to]);
    gl.uniform1f(u.progress, Math.min(Math.max(f - from, 0), 1));
    gl.uniform2fv(u.pointer, pointer);
    gl.uniform1f(u.hover, hover);
    // wrapped so the rings stay smooth however long the page is open
    gl.uniform1f(u.time, ((performance.now() - start) / 1000) % (Math.PI * 50));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.res, Math.max(rect.width, 1), Math.max(rect.height, 1));
    paint();
  };
  new ResizeObserver(resize).observe(canvas);
  resize();

  // the cursor's rings ease in and out, and only run while it is over the frame
  let hoverFrame = 0;
  const stirring = () => {
    hover += (hoverTarget - hover) * 0.08;
    if (hoverTarget === 0 && hover < 0.002) hover = 0;
    paint();
    hoverFrame = hover > 0 || hoverTarget > 0 ? requestAnimationFrame(stirring) : 0;
  };
  const stir = () => {
    if (!hoverFrame) hoverFrame = requestAnimationFrame(stirring);
  };
  frame.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const rect = frame.getBoundingClientRect();
    pointer = [(event.clientX - rect.left) / rect.width, 1 - (event.clientY - rect.top) / rect.height];
    hoverTarget = 1;
    stir();
  });
  frame.addEventListener('pointerleave', () => {
    hoverTarget = 0;
    stir();
  });

  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    lost = true;
    frame.removeAttribute('data-gl');
  });

  return {
    draw(next: number) {
      f = next;
      paint();
    },
  };
}
