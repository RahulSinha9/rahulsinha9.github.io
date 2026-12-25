import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Animated engineering background with:
 * - Slowly panning cyber grid
 * - Moving ambient cyan/blue light beams
 * - Lightweight floating particles & subtle connecting lines
 * - Smooth cursor-following ambient spotlight
 */
export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [cursor, setCursor] = useState({ x: 50, y: 35, active: false });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      setCursor({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
        active: true,
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const count = window.innerWidth < 768 ? 18 : 34;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.6 + 0.8,
    }));

    let raf = 0;
    const render = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReduced) {
          p.x += p.vx * 1.4;
          p.y += p.vy * 1.4;
          if (p.x < 0) p.x = w;
          if (p.x > w) p.x = 0;
          if (p.y < 0) p.y = h;
          if (p.y > h) p.y = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 1.15, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(34, 211, 238, 0.52)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 145) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 145) * 0.16})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          }
        }
      }

      if (!prefersReduced) raf = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Continuously panning engineering grid */}
      <div className="absolute inset-0 bg-grid-pattern animate-grid-pan opacity-80" />

      {/* Network particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-80" />

      {/* Animated ambient light beams */}
      <motion.div
        animate={{ x: ['-15%', '20%', '-15%'], opacity: [0.35, 0.65, 0.35] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-32 left-0 w-[620px] h-[620px] rounded-full bg-cyan-500/14 blur-[130px]"
      />
      <motion.div
        animate={{ x: ['15%', '-18%', '15%'], y: ['0%', '10%', '0%'] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/4 -right-24 w-[560px] h-[560px] rounded-full bg-blue-600/16 blur-[140px]"
      />

      {/* Smooth cursor-following glow */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: cursor.active ? 1 : 0,
          background: `radial-gradient(480px circle at ${cursor.x}% ${cursor.y}%, rgba(34, 211, 238, 0.11), transparent 65%)`,
        }}
      />

      {/* Soft bottom vignette */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#080D18] to-transparent" />
    </div>
  );
}
