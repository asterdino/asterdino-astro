/**
 * Sparkles: a field of tiny twinkling particles on a canvas
 * ([data-sparkles]), drifting slowly in every direction. Each particle's
 * opacity swings between FADE_MIN and 1 at its own pace; a particle that
 * drifts out of the box comes back in at the other side. Clicking the field
 * adds a few more where you clicked.
 *
 * How many: DENSITY particles for every DENSITY_AREA square pixels of the
 * box, so a narrow field on a phone is as dense as a wide one. Colour: the
 * canvas's --sparkles-color. Size: --sparkles-min and --sparkles-max, a
 * radius in CSS pixels.
 *
 * The canvas fades in once the first frame is drawn (data-ready). It runs
 * only while on screen. Reduced motion: one still frame.
 */
import { prefersReducedMotion } from './utils';

const DENSITY = 1200;
const DENSITY_AREA = 400 * 400;
const MAX_PARTICLES = 1600;
/** Drift: pixels per frame at 60 fps, picked per particle */
const SPEED_MIN = 0.1;
const SPEED_MAX = 1;
/** Twinkle: the lowest opacity, and the swing per second at full pace */
const FADE_MIN = 0.1;
const TWINKLE_RATE = 1.8;
/** Particles a click adds */
const PUSH = 4;
/** Device pixels per CSS pixel, at most */
const MAX_RATIO = 2;
/** Opacity steps: particles are drawn in one path per step */
const STEPS = 8;

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  /** +1 brightening, -1 fading */
  direction: number;
  pace: number;
}

function setupSparkles(canvas: HTMLCanvasElement): void {
  const context = canvas.getContext('2d');
  if (!context) return;

  const style = getComputedStyle(canvas);
  const colour = style.getPropertyValue('--sparkles-color').trim() || 'white';
  const minSize = parseFloat(style.getPropertyValue('--sparkles-min')) || 0.4;
  const maxSize = parseFloat(style.getPropertyValue('--sparkles-max')) || 1;
  const still = prefersReducedMotion();

  let width = 0;
  let height = 0;
  let ratio = 1;
  let particles: Particle[] = [];
  let visible = false;
  let frame = 0;
  let last = 0;

  const random = (min: number, max: number) => min + Math.random() * (max - min);

  const make = (x = random(0, width), y = random(0, height)): Particle => {
    const angle = random(0, Math.PI * 2);
    const speed = random(SPEED_MIN, SPEED_MAX);
    return {
      x,
      y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      radius: random(minSize, maxSize),
      opacity: random(FADE_MIN, 1),
      direction: Math.random() < 0.5 ? -1 : 1,
      pace: random(0.5, 1),
    };
  };

  const fill = () => {
    const target = Math.min(MAX_PARTICLES, Math.round((DENSITY * width * height) / DENSITY_AREA));
    particles = particles.filter((particle) => particle.x <= width && particle.y <= height).slice(0, target);
    while (particles.length < target) particles.push(make());
  };

  const draw = () => {
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    context.fillStyle = colour;
    const steps: Particle[][] = Array.from({ length: STEPS }, () => []);
    for (const particle of particles) {
      steps[Math.min(STEPS - 1, Math.floor(particle.opacity * STEPS))].push(particle);
    }
    steps.forEach((group, step) => {
      if (!group.length) return;
      context.globalAlpha = (step + 1) / STEPS;
      context.beginPath();
      for (const { x, y, radius } of group) {
        context.moveTo(x + radius, y);
        context.arc(x, y, radius, 0, Math.PI * 2);
      }
      context.fill();
    });
  };

  const step = (elapsed: number) => {
    const frames = elapsed * 60;
    for (const particle of particles) {
      particle.x += particle.vx * frames;
      particle.y += particle.vy * frames;
      // Out one side, in at the other
      if (particle.x < -particle.radius) particle.x = width + particle.radius;
      else if (particle.x > width + particle.radius) particle.x = -particle.radius;
      if (particle.y < -particle.radius) particle.y = height + particle.radius;
      else if (particle.y > height + particle.radius) particle.y = -particle.radius;

      particle.opacity += particle.direction * particle.pace * TWINKLE_RATE * elapsed;
      if (particle.opacity >= 1) {
        particle.opacity = 1;
        particle.direction = -1;
      } else if (particle.opacity <= FADE_MIN) {
        particle.opacity = FADE_MIN;
        particle.direction = 1;
      }
    }
  };

  const loop = (time: number) => {
    const elapsed = last ? Math.min(time - last, 64) / 1000 : 0;
    last = time;
    step(elapsed);
    draw();
    frame = visible ? requestAnimationFrame(loop) : 0;
  };

  const start = () => {
    if (frame || still) return;
    last = 0;
    frame = requestAnimationFrame(loop);
  };

  const resize = () => {
    ratio = Math.min(window.devicePixelRatio || 1, MAX_RATIO);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    fill();
    draw();
    canvas.dataset.ready = '';
  };

  canvas.addEventListener('click', (event) => {
    const box = canvas.getBoundingClientRect();
    for (let index = 0; index < PUSH; index++) {
      particles.push(make(event.clientX - box.left, event.clientY - box.top));
    }
    if (still) draw();
  });

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) start();
  }).observe(canvas);
}

export function initSparkles(): void {
  document.querySelectorAll<HTMLCanvasElement>('[data-sparkles]').forEach((canvas) => {
    if (canvas.dataset.sparklesReady) return;
    canvas.dataset.sparklesReady = 'true';
    setupSparkles(canvas);
  });
}
