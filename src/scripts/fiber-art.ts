/**
 * Generative "fiber light" art for the footer: hundreds of thin luminous
 * strands that fan out on the left and converge on the footer divider.
 *
 * Colours are read from the design tokens at runtime so the art always
 * follows the brand palette. The animation pauses off-screen and renders a
 * single static frame for users who prefer reduced motion.
 */
import { readToken, mulberry32 } from './utils';

interface Fiber {
  startX: number; // 0..1 of art width
  startY: number; // 0..1 of art height
  bend: number;
  phase: number;
  speed: number;
  width: number;
  hueMix: number;
}

const FIBER_COUNT = 280;
const FRAME_INTERVAL = 1000 / 30;

export function initFiberArt(): void {
  const canvas = document.querySelector<HTMLCanvasElement>('[data-fiber-canvas]');
  const footer = canvas?.closest<HTMLElement>('[data-footer]');
  const anchor = footer?.querySelector<HTMLElement>('[data-fiber-anchor]');
  const ctx = canvas?.getContext('2d');
  if (!canvas || !footer || !ctx) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const random = mulberry32(7);
  const fibers: Fiber[] = Array.from({ length: FIBER_COUNT }, () => ({
    startX: random() * 0.55,
    startY: 0.04 + random() * 0.92,
    bend: (random() - 0.5) * 0.5,
    phase: random() * Math.PI * 2,
    speed: 0.25 + random() * 0.5,
    width: 0.35 + random() * 0.7,
    hueMix: random(),
  }));

  const colors = {
    deep: readToken('--palette-brand-500'),
    mid: readToken('--palette-brand-400'),
    light: readToken('--palette-brand-200'),
    white: readToken('--palette-white'),
  };

  let width = 0;
  let height = 0;
  let target = { x: 0, y: 0 };
  let artWidth = 0;
  let running = false;
  let lastFrame = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const anchorRect = anchor?.getBoundingClientRect();
    const isWide = window.matchMedia('(min-width: 1025px)').matches;
    if (anchorRect && isWide) {
      target = { x: anchorRect.left - rect.left, y: anchorRect.top - rect.top };
    } else {
      target = { x: width * 0.92, y: height * 0.55 };
    }
    artWidth = target.x;
  };

  const draw = (time: number) => {
    ctx.clearRect(0, 0, width, height);
    ctx.globalCompositeOperation = 'lighter';
    const t = time / 1000;

    for (const fiber of fibers) {
      const sway = reduceMotion ? 0 : Math.sin(t * fiber.speed + fiber.phase) * 10;
      const x0 = fiber.startX * artWidth;
      const y0 = fiber.startY * height + sway;
      const spread = y0 - target.y;

      const c1x = x0 + (target.x - x0) * 0.35;
      const c1y = y0 + spread * fiber.bend;
      const c2x = x0 + (target.x - x0) * 0.75;
      const c2y = target.y + spread * 0.08;

      const gradient = ctx.createLinearGradient(x0, y0, target.x, target.y);
      gradient.addColorStop(0, withAlpha(fiber.hueMix > 0.5 ? colors.mid : colors.deep, 0.05));
      gradient.addColorStop(0.55, withAlpha(fiber.hueMix > 0.5 ? colors.light : colors.mid, 0.28));
      gradient.addColorStop(1, withAlpha(colors.white, 0.65));

      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.bezierCurveTo(c1x, c1y, c2x, c2y, target.x, target.y);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = fiber.width;
      ctx.stroke();

      // Tiny luminous tip at the loose end of each strand
      ctx.fillStyle = withAlpha(colors.light, 0.35);
      ctx.fillRect(x0 - 1, y0 - 0.5, 2, 1);
    }

    ctx.globalCompositeOperation = 'source-over';
  };

  const loop = (time: number) => {
    if (!running) return;
    if (time - lastFrame >= FRAME_INTERVAL) {
      draw(time);
      lastFrame = time;
    }
    window.requestAnimationFrame(loop);
  };

  const start = () => {
    if (running || reduceMotion) return;
    running = true;
    window.requestAnimationFrame(loop);
  };

  const stop = () => {
    running = false;
  };

  resize();
  draw(0);

  new ResizeObserver(() => {
    resize();
    draw(performance.now());
  }).observe(footer);

  new IntersectionObserver(([entry]) => (entry?.isIntersecting ? start() : stop()), {
    rootMargin: '100px',
  }).observe(footer);
}

/** Converts any CSS colour string from a token into an rgba() with alpha. */
function withAlpha(color: string, alpha: number): string {
  const hex = color.trim().replace('#', '');
  if (/^[0-9a-f]{6}$/i.test(hex)) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }
  return color;
}
