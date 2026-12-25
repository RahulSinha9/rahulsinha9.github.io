import { motion } from 'framer-motion';
import { DURATION, EASE_CINEMATIC, VIEWPORT_ONCE } from './motion/motionConfig';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeaderProps) {
  const isCenter = align === 'center';

  return (
    <div className={isCenter ? 'text-center max-w-3xl mx-auto mb-12' : 'max-w-3xl mb-12'}>
      {/* Restrained precision accent line */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: DURATION.slow, ease: EASE_CINEMATIC }}
        className={`h-[1.5px] w-12 rounded-full mb-4 bg-gradient-to-r from-cyan-400 via-blue-400 to-teal-300 ${
          isCenter ? 'mx-auto origin-center' : 'origin-left'
        }`}
      />

      {/* Eyebrow pill */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: DURATION.fast, delay: 0.06, ease: EASE_CINEMATIC }}
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/8 border border-cyan-500/22 text-cyan-300 text-[11px] font-mono uppercase tracking-[0.16em] mb-4 ${
          isCenter ? 'mx-auto' : ''
        }`}
      >
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
        {eyebrow}
      </motion.div>

      {/* Crisp clip-path masked headline reveal (zero blur fuzz, sharp typography) */}
      <div className="overflow-hidden">
        <motion.h2
          initial={{ y: '105%', opacity: 0 }}
          whileInView={{ y: '0%', opacity: 1 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: DURATION.medium, delay: 0.1, ease: EASE_CINEMATIC }}
          className="text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-[#F5F7FA] leading-[1.15]"
        >
          {title}
        </motion.h2>
      </div>

      {/* Progressive description reveal */}
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: DURATION.medium, delay: 0.18, ease: EASE_CINEMATIC }}
          className="mt-4 text-base sm:text-lg text-[#91A0B8] leading-relaxed"
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
