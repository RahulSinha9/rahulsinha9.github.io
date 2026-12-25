import { useEffect, useRef } from 'react';

interface Node3D {
  x: number;
  y: number;
  z: number;
  label: string;
  color: string;
}

const NODES: Node3D[] = [
  { x: 0, y: -0.92, z: 0, label: 'AWS', color: '#22d3ee' },
  { x: 0.98, y: -0.25, z: 0.35, label: 'EKS', color: '#3b82f6' },
  { x: -0.98, y: -0.2, z: -0.3, label: 'Terraform', color: '#14b8a6' },
  { x: 0.58, y: 0.72, z: -0.55, label: 'Docker', color: '#38bdf8' },
  { x: -0.58, y: 0.7, z: 0.55, label: 'CI/CD', color: '#2dd4bf' },
  { x: 0.15, y: 0.1, z: -0.88, label: 'RDS', color: '#60a5fa' },
];

const EDGES: [number, number][] = [
  [0, 1], [0, 2], [0, 5],
  [1, 3], [1, 5],
  [2, 4], [2, 5],
  [3, 4], [3, 5],
];

/**
 * Lightweight lazy-loaded 3D-projected cloud infrastructure constellation canvas.
 * Zero heavy WebGL dependencies; responds smoothly to pointer movement & respects prefers-reduced-motion.
 */
export default function InfrastructureCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let angle = 0;
    let t = 0;
    let targetTilt = 0;

    const onPointer = (e: PointerEvent) => {
      targetTilt = (e.clientX / window.innerWidth - 0.5) * 0.45;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      const w = canvas.getBoundingClientRect().width;
      const h = canvas.getBoundingClientRect().height;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const scale = Math.min(w, h) * 0.39;
      const a = angle + targetTilt;
      const cos = Math.cos(a);
      const sin = Math.sin(a);

      const projected = NODES.map((n) => {
        const rx = n.x * cos - n.z * sin;
        const rz = n.x * sin + n.z * cos;
        const depth = 2.6 / (2.6 - rz);
        return {
          x: cx + rx * scale * depth,
          y: cy + n.y * scale * depth,
          depth,
          label: n.label,
          color: n.color,
        };
      });

      // Edges + animated traveling data packets
      EDGES.forEach(([i1, i2], i) => {
        const p1 = projected[i1];
        const p2 = projected[i2];
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.strokeStyle = 'rgba(34, 211, 238, 0.22)';
        ctx.lineWidth = 1;
        ctx.stroke();

        const pt = (t * 0.45 + i * 0.19) % 1;
        const px = p1.x + (p2.x - p1.x) * pt;
        const py = p1.y + (p2.y - p1.y) * pt;
        ctx.beginPath();
        ctx.arc(px, py, 2.3, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(34, 211, 238, 0.85)';
        ctx.fill();
      });

      // Nodes + subtle labels
      projected.forEach((p) => {
        const r = 4.2 * p.depth;
        ctx.beginPath();
        ctx.arc(p.x, p.y, r + 6, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(34, 211, 238, 0.09)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.fillStyle = `rgba(226, 232, 240, ${Math.min(0.45 + (p.depth - 0.7) * 0.7, 0.9)})`;
        ctx.fillText(p.label, p.x + r + 5, p.y + 3);
      });

      if (!prefersReduced) {
        angle += 0.0042;
        t += 0.015;
        raf = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-10 w-[calc(100%+5rem)] h-[calc(100%+5rem)] opacity-75 hidden sm:block"
    />
  );
}
