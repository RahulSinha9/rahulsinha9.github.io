import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Cloud,
  Code2,
  Container,
  GitBranch,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { SKILL_CATEGORIES, type SkillCategory } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { getTechnologyIcon } from './SkillIcons';
import { TiltCard } from './motion/MotionPrimitives';

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  cloud: Cloud,
  containers: Container,
  git: GitBranch,
  activity: Activity,
  shield: ShieldCheck,
  code: Code2,
};

const ACCENT_ICON_STYLES: Record<SkillCategory['accent'], string> = {
  cyan: 'bg-cyan-500/12 text-cyan-300 border-cyan-500/30',
  blue: 'bg-blue-500/12 text-blue-300 border-blue-500/30',
  teal: 'bg-teal-500/12 text-teal-300 border-teal-500/30',
};

function TechBadge({ name }: { name: string }) {
  const TechIcon = getTechnologyIcon(name);
  return (
    <span className="tech-badge">
      <TechIcon className="w-[15px] h-[15px] shrink-0 text-cyan-400" aria-hidden="true" />
      <span>{name}</span>
    </span>
  );
}

export function Skills() {
  const [selected, setSelected] = useState<string>('all');

  const visible =
    selected === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selected);

  return (
    <section
      id="skills"
      className="relative py-20 lg:py-24 bg-[#0D1524]/45 border-t border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="[&>div]:mb-8">
          <SectionHeader
            eyebrow="Technical Skills"
            title="Cloud & Platform Engineering Stack."
            description="Production tooling across AWS infrastructure, container orchestration, CI/CD & GitOps, observability, security scanning, databases, and streaming."
            align="center"
          />
        </div>

        {/* Centered Single-Line Category Filter Pills (scrollable on narrow mobile) */}
        <div className="mb-8 -mx-4 px-4 sm:mx-0 sm:px-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex items-center justify-start sm:justify-center gap-2 flex-nowrap w-max sm:w-full mx-auto py-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selected === 'all'}
              onClick={() => setSelected('all')}
              className={`h-9 px-3.5 rounded-full text-xs font-mono whitespace-nowrap shrink-0 transition-all border cursor-pointer ${
                selected === 'all'
                  ? 'bg-cyan-500/18 text-cyan-200 border-cyan-400/60 shadow-[0_0_16px_-6px_rgba(34,211,238,0.65)]'
                  : 'bg-[#111D2E]/75 text-[#91A0B8] border-slate-800 hover:border-slate-600 hover:text-[#F5F7FA]'
              }`}
            >
              All Domains
            </button>

            {SKILL_CATEGORIES.map((cat) => {
              const isActive = selected === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelected(cat.id)}
                  className={`h-9 px-3.5 rounded-full text-xs font-mono whitespace-nowrap shrink-0 transition-all border cursor-pointer ${
                    isActive
                      ? 'bg-cyan-500/18 text-cyan-200 border-cyan-400/60 shadow-[0_0_16px_-6px_rgba(34,211,238,0.65)]'
                      : 'bg-[#111D2E]/75 text-[#91A0B8] border-slate-800 hover:border-slate-600 hover:text-[#F5F7FA]'
                  }`}
                >
                  {cat.shortLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 3x2 Desktop Grid / 2-col Tablet / 1-col Mobile */}
        <div
          className={`grid gap-5 items-stretch ${
            visible.length === 1
              ? 'grid-cols-1 max-w-xl mx-auto'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visible.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.icon] ?? Cloud;
            const iconStyle = ACCENT_ICON_STYLES[cat.accent];

            return (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className="h-full"
              >
                <TiltCard className="h-full rounded-2xl">
                  <article className="rounded-2xl p-6 glass-card glass-card-hover flex flex-col h-full">
                    {/* Standardized Card Header */}
                    <div className="flex items-start gap-3.5 mb-2.5">
                      <div
                        className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${iconStyle}`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <h3 className="text-[16px] font-bold text-[#F5F7FA] leading-snug pt-0.5">
                        {cat.title}
                      </h3>
                    </div>

                    {/* Short Category Description */}
                    <p className="text-xs text-[#91A0B8] leading-relaxed mb-5">
                      {cat.subtitle}
                    </p>

                    {/* Uniform Top-Aligned Badge Collection */}
                    <div className="flex flex-wrap items-center content-start gap-[9px]">
                      {cat.items.map((item) => (
                        <TechBadge key={item.name} name={item.name} />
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
