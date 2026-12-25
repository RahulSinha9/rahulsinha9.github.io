import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Cloud, Container, Cpu, GitBranch } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { TiltCard } from './motion/MotionPrimitives';

const DISCIPLINES = [
  {
    id: 'devops',
    role: 'DEVOPS',
    shortDesc: 'Automation & Delivery',
    title: 'DevOps Engineering',
    icon: GitBranch,
    accent: 'text-cyan-300 bg-cyan-500/12 border-cyan-500/35',
    ring: 'border-cyan-400/60 shadow-[0_0_26px_-8px_rgba(34,211,238,0.65)]',
    stroke: '#22d3ee',
    description:
      'Automating software delivery, improving release workflows and connecting development with operations.',
    technologies: ['Jenkins', 'GitHub Actions', 'Bitbucket Pipelines', 'Docker', 'Git', 'GitOps', 'Argo CD'],
  },
  {
    id: 'cloud',
    role: 'CLOUD',
    shortDesc: 'AWS Infrastructure',
    title: 'Cloud Engineering',
    icon: Cloud,
    accent: 'text-blue-300 bg-blue-500/12 border-blue-500/35',
    ring: 'border-blue-400/60 shadow-[0_0_26px_-8px_rgba(59,130,246,0.65)]',
    stroke: '#3b82f6',
    description:
      'Designing, provisioning and managing scalable, secure and cost-efficient cloud infrastructure.',
    technologies: ['AWS', 'EC2', 'VPC', 'IAM', 'S3', 'RDS', 'Aurora', 'Terraform', 'Ansible', 'Cloudflare'],
  },
  {
    id: 'sre',
    role: 'SRE',
    shortDesc: 'Reliability & Observability',
    title: 'Site Reliability Engineering',
    icon: Activity,
    accent: 'text-teal-300 bg-teal-500/12 border-teal-500/35',
    ring: 'border-teal-400/60 shadow-[0_0_26px_-8px_rgba(20,184,166,0.65)]',
    stroke: '#14b8a6',
    description:
      'Improving production reliability through monitoring, observability, incident investigation, disaster recovery and automation.',
    technologies: ['Prometheus', 'Grafana', 'CloudWatch', 'Nagios', 'RDS Replication', 'Python'],
  },
  {
    id: 'platform',
    role: 'PLATFORM',
    shortDesc: 'Kubernetes & GitOps',
    title: 'Platform Engineering',
    icon: Container,
    accent: 'text-sky-300 bg-sky-500/12 border-sky-500/35',
    ring: 'border-sky-400/60 shadow-[0_0_26px_-8px_rgba(56,189,248,0.65)]',
    stroke: '#38bdf8',
    description:
      'Building reusable infrastructure foundations, container platforms, deployment workflows and developer enablement systems.',
    technologies: ['Kubernetes', 'EKS', 'ECS', 'Helm', 'Docker', 'Terraform', 'GitOps', 'Argo CD'],
  },
] as const;

// Smooth curved Bézier connectors from the center RK hub to each of the 4 surrounding cards
const CURVES = [
  { id: 'devops', d: 'M 450 150 C 375 150, 345 68, 265 68' },
  { id: 'cloud', d: 'M 450 150 C 525 150, 555 68, 635 68' },
  { id: 'sre', d: 'M 450 150 C 375 150, 345 232, 265 232' },
  { id: 'platform', d: 'M 450 150 C 525 150, 555 232, 635 232' },
] as const;

function HubRoleCard({
  item,
  isActive,
  onSelect,
  index,
}: {
  item: (typeof DISCIPLINES)[number];
  isActive: boolean;
  onSelect: () => void;
  index: number;
}) {
  const Icon = item.icon;
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      onMouseEnter={onSelect}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay: 0.1 + index * 0.08 }}
      whileHover={{ y: -2 }}
      className={`group w-full text-left rounded-2xl p-4 sm:p-5 glass-card border transition-all duration-300 cursor-pointer flex items-center gap-3.5 ${
        isActive ? item.ring : 'border-slate-800/90 hover:border-cyan-500/40'
      }`}
    >
      <div
        className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105 ${item.accent}`}
      >
        <Icon className="w-5 h-5" aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <p className="text-xs sm:text-[13px] font-bold font-display tracking-wide text-[#F5F7FA] leading-snug">
          {item.role}
        </p>
        <p className="text-xs text-[#91A0B8] mt-0.5 leading-snug">
          {item.shortDesc}
        </p>
      </div>
    </motion.button>
  );
}

export function FourDisciplines() {
  const [activeId, setActiveId] = useState<string>('devops');

  const centerHub = (
    <TiltCard className="rounded-full w-[228px] h-[228px] mx-auto">
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Outer rotating orbital dashed energy ring */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: 360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-cyan-400/35"
        >
          <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.95)]" />
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-teal-300 shadow-[0_0_8px_rgba(45,212,191,0.9)]" />
        </motion.div>

        {/* Inner counter-rotating cyan conic ring */}
        <motion.div
          aria-hidden="true"
          animate={{ rotate: -360 }}
          transition={{ duration: 11, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute inset-2.5 rounded-full p-[1.5px] bg-[conic-gradient(from_0deg,rgba(34,211,238,0.08),rgba(34,211,238,0.85),rgba(59,130,246,0.4),rgba(20,184,166,0.75),rgba(34,211,238,0.08))]"
        >
          <div className="w-full h-full rounded-full bg-[#080D18]" />
        </motion.div>

        {/* Core Glassmorphic Circular Brain */}
        <div className="relative z-10 w-[192px] h-[192px] rounded-full bg-gradient-to-b from-[#0E1A2E]/95 to-[#070C17]/95 backdrop-blur-xl border border-cyan-500/25 shadow-[inset_0_0_32px_rgba(34,211,238,0.16),0_0_44px_-10px_rgba(34,211,238,0.55)] flex flex-col items-center justify-center px-5 text-center">
          <motion.div
            animate={{ scale: [1, 1.07, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            className="w-11 h-11 rounded-2xl bg-cyan-500/12 border border-cyan-400/45 flex items-center justify-center mb-2.5 shadow-[0_0_20px_-4px_rgba(34,211,238,0.7)]"
          >
            <Cpu className="w-5 h-5 text-cyan-300" aria-hidden="true" />
          </motion.div>
          <p className="font-display font-extrabold text-[15px] tracking-[0.14em] gradient-text-cyan-teal leading-tight">
            ENGINEERING OS
          </p>
          <p className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-slate-300/85 mt-1.5 leading-relaxed">
            Build · Automate
            <br />
            Scale · Reliability
          </p>
        </div>
      </div>
    </TiltCard>
  );

  return (
    <section
      id="disciplines"
      className="relative py-20 lg:py-24 border-t border-slate-800/60 overflow-hidden"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[360px] rounded-full bg-cyan-500/7 blur-[130px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="The Engineering Operating System"
          title="Four Disciplines. One Engineering Mindset."
          description="Uniting cloud architecture, delivery automation, platform orchestration, and site reliability into one cohesive engineering approach."
          align="center"
        />

        {/* Desktop Radial 4-Direction Engineering Identity Hub */}
        <div className="hidden lg:block relative max-w-[940px] mx-auto mb-12 py-4">
          {/* Curved SVG Connections Layer */}
          <svg
            viewBox="0 0 900 300"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 w-full h-full z-0"
          >
            {CURVES.map((curve) => {
              const disc = DISCIPLINES.find((d) => d.id === curve.id)!;
              const isActive = activeId === curve.id;
              return (
                <g key={curve.id}>
                  <motion.path
                    d={curve.d}
                    fill="none"
                    stroke={isActive ? disc.stroke : 'rgba(100, 116, 139, 0.35)'}
                    strokeWidth={isActive ? 2.2 : 1.25}
                    initial={{ pathLength: 0, opacity: 0.4 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.9, ease: 'easeOut' }}
                    style={{
                      filter: isActive ? `drop-shadow(0 0 6px ${disc.stroke})` : 'none',
                      transition: 'stroke 0.25s ease, stroke-width 0.25s ease',
                    }}
                  />
                  {isActive && (
                    <motion.path
                      d={curve.d}
                      fill="none"
                      stroke="#ffffff"
                      strokeOpacity={0.85}
                      strokeWidth={2}
                      strokeDasharray="10 220"
                      initial={{ strokeDashoffset: 230 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 1.9, repeat: Infinity, ease: 'linear' }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* 3-Column Symmetrical Hub Grid */}
          <div className="relative z-10 grid grid-cols-[minmax(0,1fr)_220px_minmax(0,1fr)] gap-x-10 gap-y-8 items-center">
            {/* Left Column: DevOps (top) & SRE (bottom) */}
            <div className="flex flex-col gap-12">
              <HubRoleCard
                item={DISCIPLINES[0]}
                isActive={activeId === DISCIPLINES[0].id}
                onSelect={() => setActiveId(DISCIPLINES[0].id)}
                index={0}
              />
              <HubRoleCard
                item={DISCIPLINES[2]}
                isActive={activeId === DISCIPLINES[2].id}
                onSelect={() => setActiveId(DISCIPLINES[2].id)}
                index={2}
              />
            </div>

            {/* Center Column: Primary RK Glass Hub */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="flex items-center justify-center"
            >
              {centerHub}
            </motion.div>

            {/* Right Column: Cloud (top) & Platform (bottom) */}
            <div className="flex flex-col gap-12">
              <HubRoleCard
                item={DISCIPLINES[1]}
                isActive={activeId === DISCIPLINES[1].id}
                onSelect={() => setActiveId(DISCIPLINES[1].id)}
                index={1}
              />
              <HubRoleCard
                item={DISCIPLINES[3]}
                isActive={activeId === DISCIPLINES[3].id}
                onSelect={() => setActiveId(DISCIPLINES[3].id)}
                index={3}
              />
            </div>
          </div>
        </div>

        {/* Tablet & Mobile Hub Layout */}
        <div className="lg:hidden mb-10 flex flex-col items-center">
          {centerHub}
          <div
            aria-hidden="true"
            className="w-px h-7 bg-gradient-to-b from-cyan-400/70 to-slate-700/40 my-1"
          />
          <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {DISCIPLINES.map((item, idx) => (
              <HubRoleCard
                key={item.id}
                item={item}
                isActive={activeId === item.id}
                onSelect={() => setActiveId(item.id)}
                index={idx}
              />
            ))}
          </div>
        </div>

        {/* Four Interactive Discipline Detail Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {DISCIPLINES.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                onMouseEnter={() => setActiveId(item.id)}
                className="h-full"
              >
                <TiltCard className="h-full rounded-2xl">
                  <article
                    className={`rounded-2xl p-5 glass-card flex flex-col h-full border transition-all duration-300 ${
                      isActive ? item.ring : 'border-slate-800/90 hover:border-cyan-500/35'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${item.accent}`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-slate-400">
                        {item.shortDesc.split(' ')[0]}
                      </span>
                    </div>

                    <h3 className="text-[17px] font-bold text-[#F5F7FA] leading-snug mb-2">
                      {item.title}
                    </h3>

                    <p className="text-xs text-[#91A0B8] leading-relaxed mb-4">
                      {item.description}
                    </p>

                    <div className="mt-auto flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/80">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-md text-[10.5px] font-mono text-sky-200 bg-[#080D18]/85 border border-slate-700/75"
                        >
                          {tech}
                        </span>
                      ))}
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
