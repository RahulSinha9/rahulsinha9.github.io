import { motion } from 'framer-motion';
import {
  BookText,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { MagneticButton } from './motion/MotionPrimitives';

export function Contact() {
  return (
    <section
      id="contact"
      className="relative py-20 lg:py-28 border-t border-slate-800/60 overflow-hidden"
    >
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.15, 1], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[700px] h-[340px] rounded-full bg-cyan-500/14 blur-[130px]"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact"
          title="Let's Build Something Reliable Together."
          description="Have an interesting infrastructure challenge or DevOps opportunity? Let's connect."
          align="center"
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl p-6 sm:p-10 glass-card gradient-border-subtle"
        >
          {/* Direct Email CTA */}
          <div className="text-center pb-8 mb-8 border-b border-slate-800/80">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-3 text-lg sm:text-2xl font-display font-bold gradient-text hover:opacity-90 transition-opacity break-all"
            >
              <Mail className="w-6 h-6 text-cyan-400 shrink-0" />
              {PROFILE.email}
            </a>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <MagneticButton>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-[#080D18] bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-300 hover:brightness-110 transition-all shadow-[0_0_26px_-6px_rgba(34,211,238,0.7)]"
                >
                  <Mail className="w-4 h-4" />
                  Send Email
                </a>
              </MagneticButton>
              <a
                href={PROFILE.resumePath}
                download="RahulDevOps.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-[#F5F7FA] bg-[#111D2E] hover:bg-[#16253B] border border-slate-700 hover:border-cyan-500/45 transition-all"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                Download Resume
              </a>
            </div>
          </div>

          {/* Social Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-xl bg-[#080D18]/85 border border-slate-800 hover:border-cyan-500/45 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Github className="w-5 h-5 text-cyan-400" />
                <div>
                  <p className="text-sm font-semibold text-[#F5F7FA]">GitHub</p>
                  <p className="text-xs font-mono text-[#91A0B8]">@{PROFILE.githubUsername}</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-cyan-300 transition-colors" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-xl bg-[#080D18]/85 border border-slate-800 hover:border-blue-500/45 transition-colors"
            >
              <div className="flex items-center gap-3">
                <Linkedin className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="text-sm font-semibold text-[#F5F7FA]">LinkedIn</p>
                  <p className="text-xs font-mono text-[#91A0B8]">Rahul Kumar</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-blue-300 transition-colors" />
            </a>

            <a
              href={PROFILE.hashnodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between p-4 rounded-xl bg-[#080D18]/85 border border-slate-800 hover:border-teal-500/45 transition-colors"
            >
              <div className="flex items-center gap-3">
                <BookText className="w-5 h-5 text-teal-400" />
                <div>
                  <p className="text-sm font-semibold text-[#F5F7FA]">Hashnode</p>
                  <p className="text-xs font-mono text-[#91A0B8]">Rahul Kumar</p>
                </div>
              </div>
              <ExternalLink className="w-4 h-4 text-slate-500 group-hover:text-teal-300 transition-colors" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
