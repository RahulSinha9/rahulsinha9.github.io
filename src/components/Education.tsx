import { motion } from 'framer-motion';
import { GraduationCap, Calendar } from 'lucide-react';
import { EDUCATION } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

export function Education() {
  return (
    <section
      id="education"
      className="relative py-16 lg:py-24 bg-[#0D1524]/45 border-t border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Education"
          title="Academic Background."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-2xl p-6 glass-card glass-card-hover hover:-translate-y-0.5 flex items-start gap-4"
            >
              <div className="w-12 h-12 rounded-xl bg-cyan-500/12 border border-cyan-500/30 flex items-center justify-center text-cyan-300 shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#F5F7FA]">{edu.degree}</h3>
                <p className="text-sm font-medium text-cyan-300 mt-0.5">{edu.field}</p>
                <p className="text-sm text-[#91A0B8] mt-2">{edu.institution}</p>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-mono text-slate-400">
                  <Calendar className="w-3.5 h-3.5 text-teal-400" />
                  {edu.period}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
