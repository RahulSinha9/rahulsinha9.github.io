import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Blocks,
  Cloud,
  Container,
  Download,
  GitMerge,
  Github,
  Layers,
  User,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { AnimatedBackground } from './AnimatedBackground';
import { TerminalWindow } from './TerminalWindow';
import { MagneticButton } from './motion/MotionPrimitives';

const InfrastructureCanvas = lazy(() => import('./InfrastructureCanvas'));

const ROLES = [
  'DevOps Engineer',
  'Cloud Engineer',
  'Site Reliability Engineer',
  'Platform Engineer',
];

const TOP_BADGES = [
  { label: 'AWS · Multi-AZ', icon: Cloud, color: 'text-cyan-400', duration: 4.8 },
  { label: 'Kubernetes · EKS', icon: Layers, color: 'text-blue-400', duration: 5.5 },
  { label: 'Terraform · IaC', icon: Blocks, color: 'text-teal-400', duration: 6.1 },
];

const BOTTOM_BADGES = [
  { label: 'Docker · Containers', icon: Container, color: 'text-sky-400', duration: 5.2 },
  { label: 'GitOps · Argo CD', icon: GitMerge, color: 'text-cyan-300', duration: 5.9 },
  { label: 'Prometheus · Monitoring', icon: Activity, color: 'text-teal-300', duration: 4.9 },
];

function HeadlineWord({
  text,
  className,
  delay,
}: {
  text: string;
  className: string;
  delay: number;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 22, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`inline-block mr-[0.22em] last:mr-0 ${className}`}
    >
      {text}
    </motion.span>
  );
}

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 lg:pt-28 lg:pb-20 overflow-hidden"
    >
      {/* Always-moving engineering background + cursor-following glow */}
      <AnimatedBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 xl:gap-16 items-center">
          {/* Left column */}
          <div className="lg:col-span-6 space-y-6">
            {/* Availability & eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-3"
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/35 text-emerald-300 text-xs font-medium shadow-[0_0_16px_-6px_rgba(16,185,129,0.55)]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
                </span>
                {PROFILE.availability}
              </span>
              <span className="text-[11px] font-mono uppercase tracking-[0.16em] text-cyan-300/90">
                {PROFILE.heroLabel}
              </span>
            </motion.div>

            {/* 4-Line Cinematic Headline — gradient applied directly on each word span so all 4 lines are always brightly visible */}
            <h1 className="font-display font-extrabold tracking-tight leading-[1.08] text-[1.95rem] sm:text-5xl lg:text-[3.4rem] xl:text-[3.75rem] break-words">
              <span className="block">
                <HeadlineWord text="Building" className="text-[#F5F7FA]" delay={0.08} />
                <HeadlineWord text="Scalable" className="text-[#F5F7FA]" delay={0.16} />
              </span>
              <span className="block">
                <HeadlineWord text="Infrastructure." className="text-[#F5F7FA]" delay={0.24} />
              </span>
              <span className="block">
                <HeadlineWord text="Automating" className="gradient-text-blue" delay={0.34} />
              </span>
              <span className="block relative w-fit">
                <HeadlineWord text="Everything." className="gradient-text-cyan-teal" delay={0.44} />
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.7, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="block origin-left h-[3px] w-full rounded-full mt-1.5 bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-300 shadow-[0_0_16px_rgba(34,211,238,0.8)]"
                />
              </span>
            </h1>

            {/* Animated Sequential Role Switcher */}
            <div className="flex items-center gap-2.5 h-8" aria-live="polite">
              <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                Role:
              </span>
              <div className="relative overflow-hidden h-7 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={ROLES[roleIndex]}
                    initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="font-display font-bold text-base sm:text-lg gradient-text-cyan-teal whitespace-nowrap"
                  >
                    {ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="text-base sm:text-lg text-[#91A0B8] leading-relaxed max-w-xl"
            >
              {PROFILE.heroDescription}
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.58 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <MagneticButton>
                <a
                  href="#projects"
                  className="group relative overflow-hidden inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-[#080D18] bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-300 hover:brightness-110 transition-all shadow-[0_0_28px_-6px_rgba(34,211,238,0.75)]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </MagneticButton>
              <a
                href={PROFILE.resumePath}
                download="RahulDevOps.pdf"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold text-[#F5F7FA] bg-[#111D2E] hover:bg-[#16253B] border border-slate-700 hover:border-cyan-400/60 hover:shadow-[0_0_22px_-8px_rgba(34,211,238,0.5)] transition-all"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                Download Resume
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-[#91A0B8] hover:text-[#F5F7FA] bg-[#0D1524] border border-slate-800 hover:border-slate-600 transition-all"
              >
                <Github className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                GitHub Profile
              </a>
            </motion.div>

            {/* Animated Experience Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.66 }}
              className="pt-4 flex items-center gap-4 border-t border-slate-800/70 max-w-lg"
            >
              <div
                className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-400/45 flex items-center justify-center shrink-0 shadow-[0_0_20px_-6px_rgba(34,211,238,0.65)]"
                title="Replace with Rahul Kumar's portrait photo"
              >
                <User className="w-5 h-5 text-cyan-300" aria-hidden="true" />
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse border-2 border-[#080D18]" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#F5F7FA] truncate">
                  {PROFILE.name} ·{' '}
                  <span className="text-cyan-300 font-normal">{PROFILE.experienceBadge}</span>
                </p>
                <p className="text-xs text-[#91A0B8] truncate">{PROFILE.currentWork}</p>
              </div>
            </motion.div>
          </div>

          {/* Right column: 3D-projected mesh + non-overlapping floating badge rows + animated terminal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 w-full max-w-[620px] lg:max-w-none mx-auto relative"
          >
            <Suspense fallback={null}>
              <InfrastructureCanvas />
            </Suspense>

            {/* Top Floating Badge Row (clear above terminal, zero overlap) */}
            <div className="relative z-20 flex flex-wrap items-center justify-center sm:justify-between gap-2 mb-3.5">
              {TOP_BADGES.map((badge, i) => {
                const Icon = badge.icon;
                return (
                  <motion.div
                    key={badge.label}
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      duration: badge.duration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: i * 0.4,
                    }}
                    whileHover={{ scale: 1.05 }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-cyan-500/35 shadow-[0_6px_20px_-10px_rgba(6,182,212,0.5)] cursor-default"
                  >
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${badge.color}`} aria-hidden="true" />
                    <span className="text-[11px] font-mono text-slate-100 whitespace-nowrap">
                      {badge.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>

            {/* Main Animated Terminal */}
            <div className="relative z-10">
              <TerminalWindow />
            </div>

            {/* Bottom Floating Badge Row (clear below terminal, zero overlap) */}
            <div className="relative z-20 flex flex-wrap items-center justify-center sm:justify-between gap-2 mt-3.5">
              {BOTTOM_BADGES.map((badge, i) => {
                const Icon = badge.icon;
                return (
                  <motion.div
                    key={badge.label}
                    animate={{ y: [0, 4, 0] }}
                    transition={{
                      duration: badge.duration,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: i * 0.45,
                    }}
                    whileHover={{ scale: 1.05 }}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card border border-cyan-500/35 shadow-[0_6px_20px_-10px_rgba(20,184,166,0.5)] cursor-default"
                  >
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${badge.color}`} aria-hidden="true" />
                    <span className="text-[11px] font-mono text-slate-100 whitespace-nowrap">
                      {badge.label}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        aria-label="Scroll to explore"
        className="hidden sm:flex relative z-10 mt-10 mx-auto flex-col items-center gap-2 group"
      >
        <span className="text-[10px] font-mono uppercase tracking-[0.26em] text-slate-400 group-hover:text-cyan-300 transition-colors">
          Scroll to Explore
        </span>
        <span className="relative w-px h-9 bg-slate-700/80 overflow-hidden rounded-full">
          <span className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-3 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.9)] animate-scroll-dot" />
        </span>
      </motion.a>
    </section>
  );
}
