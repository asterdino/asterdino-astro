/**
 * Interactivity for <GlassBlocks>:
 *  - hero scene tilts gently towards the pointer
 *  - blocks with `data-parallax` drift vertically as the scene scrolls
 */
import { clamp, prefersReducedMotion } from './utils';

const MAX_TILT_DEG = 6;

export function initGlassScenes(): void {
  if (prefersReducedMotion()) return;

  const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-glass-scene]'));
  scenes.forEach((scene) => {
    if (scene.classList.contains('glass-scene--hero')) initTilt(scene);
    const parallaxBlocks = Array.from(scene.querySelectorAll<HTMLElement>('[data-parallax]'));
    if (parallaxBlocks.length > 0) initParallax(scene, parallaxBlocks);
  });
}

function initTilt(scene: HTMLElement): void {
  const host = scene.parentElement;
  if (!host || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  host.addEventListener('pointermove', (event) => {
    const rect = host.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    scene.style.setProperty('--tilt-x', `${(px * MAX_TILT_DEG).toFixed(2)}deg`);
    scene.style.setProperty('--tilt-y', `${(-py * MAX_TILT_DEG).toFixed(2)}deg`);
  });

  host.addEventListener('pointerleave', () => {
    scene.style.setProperty('--tilt-x', '0deg');
    scene.style.setProperty('--tilt-y', '0deg');
  });
}

function initParallax(scene: HTMLElement, blocks: HTMLElement[]): void {
  let visible = false;
  let ticking = false;

  const update = () => {
    ticking = false;
    const rect = scene.getBoundingClientRect();
    const viewport = window.innerHeight;
    // -1 when the scene enters from below, +1 when it leaves at the top.
    const progress = clamp((viewport / 2 - (rect.top + rect.height / 2)) / viewport, -1.5, 1.5);
    blocks.forEach((block) => {
      const speed = Number(block.dataset.parallax ?? 0);
      block.style.setProperty('--parallax-offset', `${(progress * speed * viewport).toFixed(1)}px`);
    });
  };

  const onScroll = () => {
    if (!visible || ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };

  new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting);
    if (visible) update();
  }).observe(scene);

  window.addEventListener('scroll', onScroll, { passive: true });
}
