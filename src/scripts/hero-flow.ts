/**
 * The hero's flow: a pale ink that the cursor stirs through the blue
 * backdrop (HeroBackdrop with `flow`), drawn with WebGL.
 *
 * A small fluid simulation (stable fluids: carry the flow along, push it
 * where the cursor moves, thicken it, then keep it from piling up) runs at
 * half the hero's size. How fast the water moves picks a colour between
 * the three --color-hero-flow-* tokens and how opaque the canvas is there,
 * so still water stays clear and only the wake shows. With no cursor over
 * the hero, a slow guide wanders through it on its own after a pause.
 *
 * Scrolling flings the water upward in one stream from the cursor (or the
 * guide), so the ink streams off as the hero leaves. Hovering or focusing the hero's main button (data-hero-flow-pull)
 * sends two stirrers circling it, so the ink gathers and swirls round it.
 *
 * HeroBackdrop loads it only after the page has loaded and the visitor
 * first interacts, and never for reduced motion. It sleeps while the hero
 * is off screen or the tab is hidden and steps at most 60 times a second.
 * Without float textures it does nothing and the plain backdrop stays.
 */
import { readToken } from './utils';

const SETTINGS = {
  /** Simulation grid, as a share of the hero's CSS size */
  resolution: 0.5,
  /** How hard the cursor pushes, and the radius it pushes in (grid cells) */
  force: 20,
  cursorSize: 75,
  /** Thickness of the water, and solver passes per step */
  viscosity: 25,
  viscousPasses: 24,
  pressurePasses: 24,
  dt: 0.014,
  /** The wandering guide: speed (hero widths per second), push, pause before it starts (ms), ease-in (ms) */
  autoSpeed: 0.4,
  autoIntensity: 1.8,
  autoDelay: 2000,
  autoRamp: 1000,
  /** Scrolling: push per pixel scrolled, the most pixels counted per step, and its radius (grid cells) */
  scrollIntensity: 4,
  scrollMax: 60,
  scrollSize: 110,
  /** The pull round the main button: turns per second, gap round it (px), push, radius (grid cells), ease per step */
  pullSpeed: 0.55,
  pullGap: 28,
  pullIntensity: 4,
  pullSize: 55,
  pullEase: 0.06,
};

const STEP_MS = 1000 / 60;

/* Shaders ------------------------------------------------------------------ */

const FACE_VERT = /* glsl */ `
  attribute vec2 aPosition;
  uniform vec2 boundarySpace;
  varying vec2 uv;
  void main() {
    vec2 pos = aPosition * (1.0 - boundarySpace * 2.0);
    uv = 0.5 + pos * 0.5;
    gl_Position = vec4(pos, 0.0, 1.0);
  }
`;

const MOUSE_VERT = /* glsl */ `
  attribute vec2 aPosition;
  uniform vec2 center;
  uniform vec2 scale;
  uniform vec2 px;
  varying vec2 vUv;
  void main() {
    vec2 pos = aPosition * 0.5 * scale * 2.0 * px + center;
    vUv = aPosition * 0.5 + 0.5;
    gl_Position = vec4(pos, 0.0, 1.0);
  }
`;

const PRECISION = /* glsl */ `
  #ifdef GL_FRAGMENT_PRECISION_HIGH
  precision highp float;
  #else
  precision mediump float;
  #endif
`;

const ADVECTION_FRAG = /* glsl */ `${PRECISION}
  uniform sampler2D velocity;
  uniform float dt;
  uniform vec2 fboSize;
  varying vec2 uv;
  void main() {
    vec2 ratio = max(fboSize.x, fboSize.y) / fboSize;
    // BFECC: trace back, forward again, and correct by half the error
    vec2 velOld = texture2D(velocity, uv).xy;
    vec2 spotOld = uv - velOld * dt * ratio;
    vec2 velNew = texture2D(velocity, spotOld).xy;
    vec2 spotNew = spotOld + velNew * dt * ratio;
    vec2 error = spotNew - uv;
    vec2 spot = uv - error / 2.0;
    vec2 vel = texture2D(velocity, spot).xy;
    vec2 spotBack = spot - vel * dt * ratio;
    gl_FragColor = vec4(texture2D(velocity, spotBack).xy, 0.0, 0.0);
  }
`;

const FORCE_FRAG = /* glsl */ `${PRECISION}
  uniform vec2 force;
  varying vec2 vUv;
  void main() {
    vec2 circle = (vUv - 0.5) * 2.0;
    float d = 1.0 - min(length(circle), 1.0);
    gl_FragColor = vec4(force * d * d, 0.0, 1.0);
  }
`;

const VISCOUS_FRAG = /* glsl */ `${PRECISION}
  uniform sampler2D velocity;
  uniform sampler2D velocityNew;
  uniform float v;
  uniform vec2 px;
  uniform float dt;
  varying vec2 uv;
  void main() {
    vec2 old = texture2D(velocity, uv).xy;
    vec2 n0 = texture2D(velocityNew, uv + vec2(px.x * 2.0, 0.0)).xy;
    vec2 n1 = texture2D(velocityNew, uv - vec2(px.x * 2.0, 0.0)).xy;
    vec2 n2 = texture2D(velocityNew, uv + vec2(0.0, px.y * 2.0)).xy;
    vec2 n3 = texture2D(velocityNew, uv - vec2(0.0, px.y * 2.0)).xy;
    vec2 next = 4.0 * old + v * dt * (n0 + n1 + n2 + n3);
    gl_FragColor = vec4(next / (4.0 * (1.0 + v * dt)), 0.0, 0.0);
  }
`;

const DIVERGENCE_FRAG = /* glsl */ `${PRECISION}
  uniform sampler2D velocity;
  uniform float dt;
  uniform vec2 px;
  varying vec2 uv;
  void main() {
    float x0 = texture2D(velocity, uv - vec2(px.x, 0.0)).x;
    float x1 = texture2D(velocity, uv + vec2(px.x, 0.0)).x;
    float y0 = texture2D(velocity, uv - vec2(0.0, px.y)).y;
    float y1 = texture2D(velocity, uv + vec2(0.0, px.y)).y;
    gl_FragColor = vec4((x1 - x0 + y1 - y0) / 2.0 / dt);
  }
`;

const POISSON_FRAG = /* glsl */ `${PRECISION}
  uniform sampler2D pressure;
  uniform sampler2D divergence;
  uniform vec2 px;
  varying vec2 uv;
  void main() {
    float p0 = texture2D(pressure, uv + vec2(px.x * 2.0, 0.0)).r;
    float p1 = texture2D(pressure, uv - vec2(px.x * 2.0, 0.0)).r;
    float p2 = texture2D(pressure, uv + vec2(0.0, px.y * 2.0)).r;
    float p3 = texture2D(pressure, uv - vec2(0.0, px.y * 2.0)).r;
    float div = texture2D(divergence, uv).r;
    gl_FragColor = vec4((p0 + p1 + p2 + p3) / 4.0 - div);
  }
`;

const PRESSURE_FRAG = /* glsl */ `${PRECISION}
  uniform sampler2D pressure;
  uniform sampler2D velocity;
  uniform vec2 px;
  uniform float dt;
  varying vec2 uv;
  void main() {
    float p0 = texture2D(pressure, uv + vec2(px.x, 0.0)).r;
    float p1 = texture2D(pressure, uv - vec2(px.x, 0.0)).r;
    float p2 = texture2D(pressure, uv + vec2(0.0, px.y)).r;
    float p3 = texture2D(pressure, uv - vec2(0.0, px.y)).r;
    vec2 v = texture2D(velocity, uv).xy;
    v -= vec2(p0 - p1, p2 - p3) * 0.5 * dt;
    gl_FragColor = vec4(v, 0.0, 1.0);
  }
`;

// Speed → colour (slow, mid, fast) and opacity, premultiplied for the page
const COLOR_FRAG = /* glsl */ `${PRECISION}
  uniform sampler2D velocity;
  uniform vec3 slow;
  uniform vec3 mid;
  uniform vec3 fast;
  varying vec2 uv;
  void main() {
    float speed = clamp(length(texture2D(velocity, uv).xy), 0.0, 1.0);
    vec3 color = speed < 0.5 ? mix(slow, mid, speed * 2.0) : mix(mid, fast, speed * 2.0 - 1.0);
    gl_FragColor = vec4(color * speed, speed);
  }
`;

/* WebGL plumbing ----------------------------------------------------------- */

type GL = WebGLRenderingContext | WebGL2RenderingContext;

interface Pass {
  program: WebGLProgram;
  uniform(name: string): WebGLUniformLocation | null;
}

interface Target {
  texture: WebGLTexture;
  fbo: WebGLFramebuffer;
}

/** "#2f7ef7" → [r, g, b] in 0–1 */
function toRgb(value: string): [number, number, number] {
  const match = /^#([0-9a-f]{6})$/i.exec(value);
  if (!match) return [1, 1, 1];
  const n = parseInt(match[1], 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function compile(gl: GL, type: number, source: string): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return false;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

function createPass(gl: GL, vertexSource: string, fragmentSource: string): Pass | null {
  const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.bindAttribLocation(program, 0, 'aPosition');
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  const locations = new Map<string, WebGLUniformLocation | null>();
  return {
    program,
    uniform(name) {
      if (!locations.has(name)) locations.set(name, gl.getUniformLocation(program, name));
      return locations.get(name) ?? null;
    },
  };
}

/** The float texture format to simulate in, or null when the device can't render to one */
function floatFormat(gl: GL): { internal: number; type: number; filter: number } | null {
  if ('RGBA16F' in gl) {
    const renderable =
      gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float');
    if (!renderable) return null;
    return { internal: gl.RGBA16F, type: gl.HALF_FLOAT, filter: gl.LINEAR };
  }
  const half = gl.getExtension('OES_texture_half_float');
  if (!half) return null;
  gl.getExtension('EXT_color_buffer_half_float');
  const linear = gl.getExtension('OES_texture_half_float_linear');
  return { internal: gl.RGBA, type: half.HALF_FLOAT_OES, filter: linear ? gl.LINEAR : gl.NEAREST };
}

/* The flow ----------------------------------------------------------------- */

export function initHeroFlow(canvas: HTMLCanvasElement): boolean {
  const options: WebGLContextAttributes = {
    alpha: true,
    premultipliedAlpha: true,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power',
  };
  const gl: GL | null = canvas.getContext('webgl2', options) ?? canvas.getContext('webgl', options);
  if (!gl) return false;
  const format = floatFormat(gl);
  if (!format) return false;

  const advection = createPass(gl, FACE_VERT, ADVECTION_FRAG);
  const force = createPass(gl, MOUSE_VERT, FORCE_FRAG);
  const viscous = createPass(gl, FACE_VERT, VISCOUS_FRAG);
  const divergence = createPass(gl, FACE_VERT, DIVERGENCE_FRAG);
  const poisson = createPass(gl, FACE_VERT, POISSON_FRAG);
  const pressure = createPass(gl, FACE_VERT, PRESSURE_FRAG);
  const color = createPass(gl, FACE_VERT, COLOR_FRAG);
  if (!advection || !force || !viscous || !divergence || !poisson || !pressure || !color) return false;

  // one quad, shared by every pass
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.disable(gl.DEPTH_TEST);

  const colors = {
    slow: toRgb(readToken('--color-hero-flow-slow', canvas)),
    mid: toRgb(readToken('--color-hero-flow-mid', canvas)),
    fast: toRgb(readToken('--color-hero-flow-fast', canvas)),
  };

  /* Grid and its float targets -------------------------------------------- */
  const grid = { w: 1, h: 1, pxX: 1, pxY: 1 };
  const names = ['vel0', 'vel1', 'visc0', 'visc1', 'div', 'p0', 'p1'] as const;
  const targets = {} as Record<(typeof names)[number], Target>;

  const allocate = (target: Target) => {
    gl.bindTexture(gl.TEXTURE_2D, target.texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, format.internal, grid.w, grid.h, 0, gl.RGBA, format.type, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
  };

  for (const name of names) {
    const texture = gl.createTexture();
    const fbo = gl.createFramebuffer();
    if (!texture || !fbo) return false;
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, format.filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, format.filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, format.internal, 1, 1, 0, gl.RGBA, format.type, null);
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texture, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) return false;
    targets[name] = { texture, fbo };
  }

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, Math.round(rect.width));
    const height = Math.max(1, Math.round(rect.height));
    canvas.width = width;
    canvas.height = height;
    grid.w = Math.max(1, Math.round(width * SETTINGS.resolution));
    grid.h = Math.max(1, Math.round(height * SETTINGS.resolution));
    grid.pxX = 1 / grid.w;
    grid.pxY = 1 / grid.h;
    for (const name of names) allocate(targets[name]);
  };

  /** Binds textures to the pass's samplers, in order, and draws into the target */
  const run = (pass: Pass, target: Target | null, textures: Record<string, Target> = {}, face = true) => {
    gl.useProgram(pass.program);
    Object.entries(textures).forEach(([name, source], unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, source.texture);
      gl.uniform1i(pass.uniform(name), unit);
    });
    if (face) {
      // the grid's outer ring is left alone, so the water ends at the edges
      const boundary = target ? [grid.pxX, grid.pxY] : [0, 0];
      gl.uniform2f(pass.uniform('boundarySpace'), boundary[0], boundary[1]);
    }
    gl.uniform2f(pass.uniform('px'), grid.pxX, grid.pxY);
    gl.bindFramebuffer(gl.FRAMEBUFFER, target ? target.fbo : null);
    if (target) gl.viewport(0, 0, grid.w, grid.h);
    else gl.viewport(0, 0, canvas.width, canvas.height);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  /** Pushes the water at (x, y) in -1…1 by a move of (dx, dy), over a radius in grid cells */
  const splat = (x: number, y: number, dx: number, dy: number, size: number) => {
    const clampTo = (value: number, edge: number, px: number) =>
      Math.min(Math.max(value, -1 + edge + px * 2), 1 - edge - px * 2);
    gl.uniform2f(force.uniform('force'), (dx / 2) * SETTINGS.force, (dy / 2) * SETTINGS.force);
    gl.uniform2f(
      force.uniform('center'),
      clampTo(x, size * grid.pxX, grid.pxX),
      clampTo(y, size * grid.pxY, grid.pxY),
    );
    gl.uniform2f(force.uniform('scale'), size, size);
    run(force, targets.vel1, {}, false);
  };

  /* Cursor and the wandering guide ---------------------------------------- */
  const pointer = { x: 0, y: 0, oldX: 0, oldY: 0, dx: 0, dy: 0, inside: false };
  const guide = { active: false, x: 0, y: 0, tx: 0, ty: 0, since: 0, last: 0 };
  let lastUser = performance.now();

  const pickTarget = () => {
    guide.tx = (Math.random() * 2 - 1) * 0.8;
    guide.ty = (Math.random() * 2 - 1) * 0.8;
  };
  pickTarget();

  window.addEventListener(
    'pointermove',
    (event) => {
      const rect = canvas.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width;
      const ny = (event.clientY - rect.top) / rect.height;
      const inside = nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1;
      if (!inside) {
        pointer.inside = false;
        return;
      }
      pointer.x = nx * 2 - 1;
      pointer.y = -(ny * 2 - 1);
      // coming in from outside, or taking over from the guide: no jump
      if (!pointer.inside || guide.active) {
        pointer.oldX = pointer.x;
        pointer.oldY = pointer.y;
      }
      pointer.inside = true;
      guide.active = false;
      lastUser = performance.now();
    },
    { passive: true },
  );
  document.documentElement.addEventListener('pointerleave', () => {
    pointer.inside = false;
  });

  const moveGuide = (now: number) => {
    if (pointer.inside || now - lastUser < SETTINGS.autoDelay) {
      guide.active = false;
      return;
    }
    if (!guide.active) {
      guide.active = true;
      guide.x = pointer.x;
      guide.y = pointer.y;
      guide.since = now;
      guide.last = now;
    }
    const seconds = Math.min((now - guide.last) / 1000, 0.05);
    guide.last = now;
    const dx = guide.tx - guide.x;
    const dy = guide.ty - guide.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 0.01) {
      pickTarget();
      return;
    }
    const t = Math.min(1, (now - guide.since) / SETTINGS.autoRamp);
    const step = Math.min(SETTINGS.autoSpeed * seconds * t * t * (3 - 2 * t), distance);
    guide.x += (dx / distance) * step;
    guide.y += (dy / distance) * step;
    pointer.x = guide.x;
    pointer.y = guide.y;
  };

  /* Scroll and the main button's pull ------------------------------------- */
  let lastScroll = window.scrollY;
  const pull = { target: 0, amount: 0, angle: 0 };
  const button = document.querySelector<HTMLElement>('[data-hero-flow-pull]');
  if (button) {
    const on = () => (pull.target = 1);
    const off = () => (pull.target = 0);
    button.addEventListener('pointerenter', (event) => event.pointerType === 'mouse' && on());
    button.addEventListener('pointerleave', off);
    button.addEventListener('focus', on);
    button.addEventListener('blur', off);
  }

  /* One step of the water, then the picture -------------------------------- */
  let previous = performance.now();
  const step = (now: number) => {
    const seconds = Math.min((now - previous) / 1000, 0.05);
    previous = now;
    moveGuide(now);
    pointer.dx = pointer.x - pointer.oldX;
    pointer.dy = pointer.y - pointer.oldY;
    pointer.oldX = pointer.x;
    pointer.oldY = pointer.y;
    if (guide.active) {
      pointer.dx *= SETTINGS.autoIntensity;
      pointer.dy *= SETTINGS.autoIntensity;
    }

    // carry the flow along itself
    gl.useProgram(advection.program);
    gl.uniform1f(advection.uniform('dt'), SETTINGS.dt);
    gl.uniform2f(advection.uniform('fboSize'), grid.w, grid.h);
    run(advection, targets.vel1, { velocity: targets.vel0 });

    // push it where the cursor moved
    gl.useProgram(force.program);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);
    splat(pointer.x, pointer.y, pointer.dx, pointer.dy, SETTINGS.cursorSize);

    // scrolling flings it upward, where the cursor (or the guide) is
    const scrolled = window.scrollY - lastScroll;
    lastScroll = window.scrollY;
    if (scrolled !== 0) {
      const lift =
        ((Math.sign(scrolled) * Math.min(Math.abs(scrolled), SETTINGS.scrollMax)) / canvas.height) *
        2 *
        SETTINGS.scrollIntensity;
      splat(pointer.x, pointer.y, 0, lift, SETTINGS.scrollSize);
    }

    // two stirrers circle the main button while it is hovered or focused
    pull.amount += (pull.target - pull.amount) * SETTINGS.pullEase;
    if (pull.target === 0 && pull.amount < 0.01) pull.amount = 0;
    if (button && pull.amount > 0) {
      const box = button.getBoundingClientRect();
      const hero = canvas.getBoundingClientRect();
      const cx = ((box.left + box.width / 2 - hero.left) / hero.width) * 2 - 1;
      const cy = -(((box.top + box.height / 2 - hero.top) / hero.height) * 2 - 1);
      const rx = ((box.width / 2 + SETTINGS.pullGap) / hero.width) * 2;
      const ry = ((box.height / 2 + SETTINGS.pullGap) / hero.height) * 2;
      const turn = SETTINGS.pullSpeed * Math.PI * 2 * seconds;
      pull.angle = (pull.angle + turn) % (Math.PI * 2);
      const push = SETTINGS.pullIntensity * pull.amount;
      for (const a of [pull.angle, pull.angle + Math.PI]) {
        splat(
          cx + Math.cos(a) * rx,
          cy + Math.sin(a) * ry,
          -Math.sin(a) * rx * turn * push,
          Math.cos(a) * ry * turn * push,
          SETTINGS.pullSize,
        );
      }
    }
    gl.disable(gl.BLEND);

    // thicken it
    gl.useProgram(viscous.program);
    gl.uniform1f(viscous.uniform('v'), SETTINGS.viscosity);
    gl.uniform1f(viscous.uniform('dt'), SETTINGS.dt);
    let vel = targets.vel1;
    for (let i = 0; i < SETTINGS.viscousPasses; i++) {
      const [from, to] = i % 2 === 0 ? [targets.visc0, targets.visc1] : [targets.visc1, targets.visc0];
      run(viscous, to, { velocity: targets.vel1, velocityNew: from });
      vel = to;
    }

    // keep it from piling up: divergence, pressure, then subtract its slope
    gl.useProgram(divergence.program);
    gl.uniform1f(divergence.uniform('dt'), SETTINGS.dt);
    run(divergence, targets.div, { velocity: vel });
    let p = targets.p1;
    for (let i = 0; i < SETTINGS.pressurePasses; i++) {
      const [from, to] = i % 2 === 0 ? [targets.p0, targets.p1] : [targets.p1, targets.p0];
      run(poisson, to, { pressure: from, divergence: targets.div });
      p = to;
    }
    gl.useProgram(pressure.program);
    gl.uniform1f(pressure.uniform('dt'), SETTINGS.dt);
    run(pressure, targets.vel0, { pressure: p, velocity: vel });

    // the picture
    gl.useProgram(color.program);
    gl.uniform3fv(color.uniform('slow'), colors.slow);
    gl.uniform3fv(color.uniform('mid'), colors.mid);
    gl.uniform3fv(color.uniform('fast'), colors.fast);
    run(color, null, { velocity: targets.vel0 });
  };

  /* Running only while it can be seen --------------------------------------- */
  let frame = 0;
  let lastStep = 0;
  let onScreen = true;
  let lost = false;

  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    if (now - lastStep < STEP_MS - 2) return;
    lastStep = now;
    step(now);
  };
  const update = () => {
    const active = onScreen && !document.hidden && !lost;
    if (active && !frame) frame = requestAnimationFrame(loop);
    if (!active && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };

  new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  }).observe(canvas);
  document.addEventListener('visibilitychange', update);
  new ResizeObserver(resize).observe(canvas);
  canvas.addEventListener('webglcontextlost', (event) => {
    event.preventDefault();
    lost = true;
    canvas.hidden = true;
    update();
  });

  resize();
  canvas.dataset.ready = '';
  update();
  return true;
}
