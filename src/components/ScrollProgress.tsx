import { motion, useScroll, useSpring } from 'framer-motion';

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 inset-x-0 h-[2.5px] origin-left z-[60] bg-gradient-to-r from-cyan-400 via-blue-500 to-teal-300 shadow-[0_0_12px_rgba(34,211,238,0.75)] pointer-events-none"
    />
  );
}
