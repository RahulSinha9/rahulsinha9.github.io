import { motion } from 'framer-motion';

interface BrandLogoProps {
  size?: number;
  className?: string;
}

/**
 * Custom futuristic engineering brand mark:
 * Layered hexagonal prism + interconnected cloud-network nodes + cyan/blue/teal depth.
 * Zero initials or generic templates.
 */
export function BrandLogo({ size = 38, className = '' }: BrandLogoProps) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.06, rotate: 6 }}
      style={{ width: size, height: size }}
      className={`relative inline-flex items-center justify-center shrink-0 rounded-xl group ${className}`}
      aria-hidden="true"
    >
      {/* Subtle outer hover glow */}
      <span className="pointer-events-none absolute -inset-1 rounded-xl bg-cyan-400/20 blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full drop-shadow-[0_0_12px_rgba(34,211,238,0.28)]"
      >
        <defs>
          <linearGradient id="rd-hex-stroke" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#14b8a6" />
          </linearGradient>
          <linearGradient id="rd-hex-fill" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#10223d" />
            <stop offset="100%" stopColor="#070d18" />
          </linearGradient>
          <linearGradient id="rd-node-link" x1="12" y1="12" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#2dd4bf" />
          </linearGradient>
        </defs>

        {/* Outer hexagonal prism shell */}
        <path
          d="M24 3.5L41.5 13.6V34.4L24 44.5L6.5 34.4V13.6L24 3.5Z"
          fill="url(#rd-hex-fill)"
          stroke="url(#rd-hex-stroke)"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />

        {/* Inner layered depth facet */}
        <path
          d="M24 9.5L36.5 16.7V31.3L24 38.5L11.5 31.3V16.7L24 9.5Z"
          stroke="rgba(34,211,238,0.28)"
          strokeWidth="1"
          strokeLinejoin="round"
        />

        {/* Animated interconnected infrastructure paths */}
        <motion.path
          d="M24 14L33 24L24 34L15 24L24 14Z"
          stroke="url(#rd-node-link)"
          strokeWidth="1.6"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
        />
        <line x1="15" y1="24" x2="33" y2="24" stroke="rgba(56,189,248,0.55)" strokeWidth="1.2" />
        <line x1="24" y1="14" x2="24" y2="34" stroke="rgba(56,189,248,0.55)" strokeWidth="1.2" />

        {/* Orbital outer network nodes */}
        <circle cx="24" cy="14" r="2.3" fill="#22d3ee" />
        <circle cx="33" cy="24" r="2.3" fill="#3b82f6" />
        <circle cx="24" cy="34" r="2.3" fill="#14b8a6" />
        <circle cx="15" cy="24" r="2.3" fill="#38bdf8" />

        {/* Glowing central core node */}
        <motion.circle
          cx="24"
          cy="24"
          r="3.2"
          fill="#e0f2fe"
          animate={{ r: [2.9, 3.5, 2.9], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>
    </motion.span>
  );
}
