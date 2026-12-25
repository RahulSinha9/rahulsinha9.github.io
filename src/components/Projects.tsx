import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { TiltCard } from './motion/MotionPrimitives';

function ProjectDiagram({ type }: { type: ProjectItem['architectureType'] }) {
  const nodes: Record<ProjectItem['architectureType'], string[]> = {
    upi: ['Route 53 / ALB', 'ECS Fargate / EKS', 'Aurora RDS', 'CloudWatch / Grafana'],
    dr: ['Primary Region', 'RDS Cross-Region', 'DR Git Branch (PR)', 'Scheduled Auto Start/Stop'],
    payvibe: ['Multi-AZ VPC', 'Amazon EKS + HPA', 'Helm + Docker', 'Jenkins / GH Actions'],
    plastk: ['Cloudflare CDN + SSL', 'Nginx Reverse Proxy', 'React + Node.js', 'MySQL (Docker)'],
  };

  const labels = nodes[type];

  return (
    <div className="w-full min-w-0 rounded-xl bg-[#080D18]/90 border border-slate-800 p-4 mb-5 overflow-hidden">
      <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-3">
        <span>Architecture Snapshot</span>
        <span className="text-cyan-400/80">Conceptual</span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 items-stretch">
        {labels.map((label, i) => (
          <div
            key={label}
            className="min-w-0 rounded-lg bg-[#111D2E] border border-cyan-500/25 px-2.5 py-2 text-center flex flex-col justify-center"
          >
            <span className="block text-[10px] font-mono text-cyan-400 mb-0.5">
              0{i + 1}
            </span>
            <span className="text-[11px] font-medium text-slate-200 leading-tight break-words">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Projects() {
  const [expandedIds, setExpandedIds] = useState<string[]>([]);

  const toggleCard = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="projects" className="relative py-20 lg:py-28 border-t border-slate-800/60">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Featured Projects"
          title="Production Infrastructure & Engineering Case Studies."
          description="Selected work spanning payment gateway platforms, disaster recovery automation, autoscaling Kubernetes clusters, and full-stack fintech deployments."
        />

        {/* Equal-height, equal-width 2-col grid on tablet/desktop; 1-col on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 items-stretch gap-[24px]">
          {PROJECTS.map((project, idx) => {
            const isExpanded = expandedIds.includes(project.id);

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="h-full w-full min-w-0"
              >
                <TiltCard className="h-full w-full rounded-[18px]">
                  <article className="w-full h-full min-w-0 box-border rounded-[18px] p-5 sm:p-[26px] glass-card glass-card-hover flex flex-col">
                {/* 1 & 2. Number, Category, Title & Client */}
                <div className="mb-4">
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="text-xs font-mono font-semibold text-cyan-400">
                      PROJECT {project.number}
                    </span>
                    <span className="text-slate-600">·</span>
                    <span className="text-xs font-mono text-[#91A0B8]">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-[22px] font-bold text-[#F5F7FA] leading-snug">
                    {project.title}
                  </h3>
                  {project.client && (
                    <p className="text-xs text-cyan-300/90 mt-1 font-medium">
                      Client: {project.client}
                    </p>
                  )}
                </div>

                {/* 3. Architecture Snapshot */}
                <ProjectDiagram type={project.architectureType} />

                {/* 4. Project Description */}
                <p className="text-sm text-[#91A0B8] leading-relaxed mb-4">
                  {project.summary}
                </p>

                {/* 5. Outcomes Box */}
                <div className="rounded-xl bg-cyan-500/8 border border-cyan-500/20 p-3.5 mb-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-cyan-300">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      Outcomes
                    </span>
                    {project.resultNote && (
                      <span className="text-[10px] font-mono text-slate-400">
                        {project.resultNote}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.results.map((r) => (
                      <span
                        key={r}
                        className="text-xs font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-md"
                      >
                        {r}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 6. Technology Badges */}
                <div className="flex flex-wrap gap-1.5 mb-5 content-start">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-mono leading-none text-sky-200 bg-[#080D18]/80 border border-slate-700/70"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* 7. Bottom-pinned Accordion Trigger + Details */}
                <div className="mt-auto">
                  <button
                    type="button"
                    onClick={() => toggleCard(project.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider text-cyan-300 bg-[#0D1524] hover:bg-[#111D2E] border border-slate-700/80 hover:border-cyan-500/40 transition-colors cursor-pointer"
                  >
                    <span>
                      {isExpanded ? 'Hide Technical Details' : 'View Responsibilities & Challenges'}
                    </span>
                    <motion.span
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="inline-flex shrink-0"
                    >
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-5 mt-5 border-t border-slate-800 space-y-5">
                          <div>
                            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 mb-3">
                              Key Responsibilities
                            </h4>
                            <ul className="space-y-2">
                              {project.responsibilities.map((item) => (
                                <li key={item} className="flex items-start gap-2 text-sm text-[#91A0B8]">
                                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="text-xs font-mono uppercase tracking-wider text-slate-300 mb-3">
                              Engineering Challenges
                            </h4>
                            <ul className="space-y-2">
                              {project.challenges.map((ch) => (
                                <li key={ch} className="flex items-start gap-2 text-sm text-[#91A0B8]">
                                  <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
                                  <span>{ch}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
