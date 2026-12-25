import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Desktop-only subtle custom cursor (dot + trailing ring).
 * Automatically disabled on touch devices and when prefers-reduced-motion is enabled.
 * Uses pointer-events-none so it never interferes with clicking or text selection.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 26, mass: 0.4 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 26, mass: 0.4 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (target?.closest('a, button, [role="tab"], [role="button"]')) {
        setHovering(true);
      } else {
        setHovering(false);
      }
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Trailing Ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: hovering ? 1.55 : 1,
          borderColor: hovering ? 'rgba(34, 211, 238, 0.85)' : 'rgba(34, 211, 238, 0.42)',
        }}
        transition={{ duration: 0.18 }}
        className="fixed -top-4 -left-4 w-8 h-8 rounded-full border bg-cyan-400/5"
      />

      {/* Crisp Center Dot */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{ scale: hovering ? 0.65 : 1 }}
        transition={{ duration: 0.15 }}
        className="fixed -top-1 -left-1 w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.95)]"
      />
    </div>
  );
}
