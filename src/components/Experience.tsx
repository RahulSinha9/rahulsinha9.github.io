import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { EXPERIENCE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Experience() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative py-20 lg:py-28 bg-[#0D1524]/45 border-t border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Experience"
          title="Professional Journey."
          description="Building, securing, and operating cloud infrastructure across fintech payments, consultancy platforms, and foundational DevOps engineering."
        />

        <div className="relative" ref={containerRef}>
          {/* Static background timeline spine */}
          <div className="hidden md:block absolute left-[19px] top-3 bottom-3 w-px bg-slate-800" />
          {/* Scroll-animated drawing timeline spine */}
          <motion.div
            style={{ scaleY: lineScale }}
            aria-hidden="true"
            className="hidden md:block origin-top absolute left-[19px] top-3 bottom-3 w-[2px] bg-gradient-to-b from-cyan-400 via-blue-500 to-teal-400 shadow-[0_0_10px_rgba(34,211,238,0.55)]"
          />

          <div className="space-y-8">
            {EXPERIENCE.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="relative md:pl-14"
              >
                {/* Timeline node */}
                <div
                  className={`hidden md:flex absolute left-0 top-6 w-10 h-10 rounded-xl items-center justify-center border ${
                    item.current
                      ? 'bg-cyan-500/15 border-cyan-400 text-cyan-300 shadow-[0_0_20px_-4px_rgba(34,211,238,0.65)]'
                      : 'bg-[#111D2E] border-slate-700 text-slate-300'
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                </div>

                <article className="rounded-2xl p-6 sm:p-8 glass-card glass-card-hover">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 mb-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-xl sm:text-2xl font-bold text-[#F5F7FA]">
                          {item.company}
                        </h3>
                        {item.client && (
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-cyan-500/12 text-cyan-300 border border-cyan-500/30">
                            {item.client}
                          </span>
                        )}
                        {item.current && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-emerald-500/12 text-emerald-300 border border-emerald-500/30">
                            Current Role
                          </span>
                        )}
                      </div>
                      <p className="text-base font-semibold text-cyan-300/95 mt-1">
                        {item.role}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#91A0B8] shrink-0">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                        {item.duration}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-teal-400" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-[#91A0B8] leading-relaxed mb-5">
                    {item.summary}
                  </p>

                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2.5 mb-6">
                    {item.responsibilities.map((resp) => (
                      <li key={resp} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/80">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-[11px] font-mono text-sky-200 bg-[#080D18]/80 border border-slate-700/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
