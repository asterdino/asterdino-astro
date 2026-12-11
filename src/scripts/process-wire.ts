/**
 * The "How we work" line (ServiceProcess): one SVG path through every node,
 * right along each step then up to the next node, the corner without a node
 * bent to --process-wire-radius. A short current runs along it at an even
 * speed, from the first node to the last, rests, then goes again. Redrawn
 * whenever the steps change size (breakpoints turn it into a straight
 * timeline on phones). No current with reduced motion.
 */
const CURRENT_LENGTH = 32; // px of the path the current covers
const SPEED = 0.3; // px per ms
const REST = 2000; // ms between runs

export function initProcessWire(): void {
  document.querySelectorAll<HTMLElement>('[data-process-wire]').forEach((root) => {
    const svg = root.querySelector<SVGSVGElement>('svg');
    const line = root.querySelector<SVGPathElement>('[data-wire-line]');
    const current = root.querySelector<SVGPathElement>('[data-wire-current]');
    const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-wire-node]'));
    if (!svg || !line || !current || nodes.length < 2) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animation: Animation | undefined;

    const draw = () => {
      const box = root.getBoundingClientRect();
      const radius =
        parseFloat(getComputedStyle(root).getPropertyValue('--process-wire-radius')) *
          parseFloat(getComputedStyle(document.documentElement).fontSize) || 0;
      const points = nodes.map((node) => {
        const r = node.getBoundingClientRect();
        return { x: r.left + r.width / 2 - box.left, y: r.top + r.height / 2 - box.top };
      });

      let d = `M ${points[0].x} ${points[0].y}`;
      for (let i = 0; i < points.length - 1; i += 1) {
        const from = points[i];
        const to = points[i + 1];
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const r = Math.min(radius, Math.abs(dx), Math.abs(dy));
        if (r < 1) {
          d += ` L ${to.x} ${to.y}`;
          continue;
        }
        const sx = Math.sign(dx);
        const sy = Math.sign(dy);
        d += ` L ${to.x - r * sx} ${from.y} Q ${to.x} ${from.y} ${to.x} ${from.y + r * sy} L ${to.x} ${to.y}`;
      }
      svg.setAttribute('viewBox', `0 0 ${box.width} ${box.height}`);
      line.setAttribute('d', d);
      current.setAttribute('d', d);

      animation?.cancel();
      if (still) return;
      const total = current.getTotalLength();
      const travel = (total + CURRENT_LENGTH) / SPEED;
      current.style.strokeDasharray = `${CURRENT_LENGTH} ${total + CURRENT_LENGTH}`;
      current.style.opacity = '1';
      animation = current.animate(
        [
          { strokeDashoffset: CURRENT_LENGTH },
          { strokeDashoffset: -total, offset: travel / (travel + REST) },
          { strokeDashoffset: -total },
        ],
        { duration: travel + REST, iterations: Infinity, easing: 'linear' },
      );
    };

    new ResizeObserver(draw).observe(root);
    draw();
  });
}
