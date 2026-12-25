import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Cloud,
  Container,
  GitBranch,
  MapPin,
  ShieldCheck,
  User,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { TiltCard } from './motion/MotionPrimitives';

const HIGHLIGHTS = [
  { value: '3+ Years', label: 'Professional Experience' },
  { value: 'AWS Cloud', label: 'Infrastructure & Automation' },
  { value: 'DevOps Engineering', label: 'CI/CD & Production Reliability' },
] as const;

const FOCUS_CARDS = [
  {
    icon: Cloud,
    title: 'Cloud Infrastructure',
    desc: 'Building and managing AWS environments using Terraform and Ansible.',
    accent: 'text-cyan-300 bg-cyan-500/12 border-cyan-500/30',
  },
  {
    icon: Container,
    title: 'Container Orchestration',
    desc: 'Working with Docker, Kubernetes, Amazon ECS and EKS.',
    accent: 'text-blue-300 bg-blue-500/12 border-blue-500/30',
  },
  {
    icon: GitBranch,
    title: 'CI/CD & GitOps',
    desc: 'Automating build and deployment workflows using Jenkins, GitHub Actions, Bitbucket Pipelines and GitOps practices.',
    accent: 'text-teal-300 bg-teal-500/12 border-teal-500/30',
  },
  {
    icon: ShieldCheck,
    title: 'Monitoring & Security',
    desc: 'Improving observability and application security using Prometheus, Grafana, CloudWatch, SonarQube and Trivy.',
    accent: 'text-cyan-300 bg-cyan-500/12 border-cyan-500/30',
  },
] as const;

const JOURNEY = [
  {
    period: '2023–2024',
    company: 'AICTE',
    role: 'DevOps Intern',
    current: false,
  },
  {
    period: '2024–2025',
    company: 'Laitkor Consultancy Services',
    role: 'DevOps Engineer',
    current: false,
  },
  {
    period: '2025–Present',
    company: 'Sygitech Solutions',
    role: 'DevOps Engineer | Client: SabPaisa',
    current: true,
  },
] as const;

function AnimatedWord({
  text,
  className = '',
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`inline-block mr-[0.24em] last:mr-0 ${className}`}
    >
      {text}
    </motion.span>
  );
}

export function About() {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`https://api.github.com/users/${PROFILE.githubUsername}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { avatar_url?: string } | null) => {
        if (!cancelled && data?.avatar_url) setAvatarUrl(data.avatar_url);
      })
      .catch(() => {
        // Silent fallback to clean icon frame
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section
      id="about"
      className="relative py-20 lg:py-24 overflow-hidden"
    >
      {/* Subtle ambient background */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-25" aria-hidden="true" />
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.25, 0.45, 0.25] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 right-0 w-[440px] h-[440px] rounded-full bg-cyan-500/10 blur-[120px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Two-Column Editorial Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Personal Introduction */}
          <div className="lg:col-span-7 space-y-5">
            <motion.div
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-[11px] font-mono uppercase tracking-[0.14em]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              About Me / The Engineer Behind The Infrastructure
            </motion.div>

            <h2 className="font-display font-extrabold tracking-tight leading-[1.12] text-3xl sm:text-4xl lg:text-[2.75rem]">
              <AnimatedWord text="Engineering" className="text-[#F5F7FA]" delay={0.05} />
              <AnimatedWord text="Reliable" className="gradient-text-cyan-teal" delay={0.12} />
              <AnimatedWord text="Cloud" className="gradient-text-cyan-teal" delay={0.19} />
              <AnimatedWord text="Infrastructure." className="gradient-text-cyan-teal" delay={0.26} />
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="text-base sm:text-lg font-medium text-slate-200 leading-relaxed max-w-2xl"
            >
              Hi, I'm Rahul Kumar — a DevOps Engineer passionate about building scalable cloud infrastructure, automating deployments and improving production reliability.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: 0.22 }}
              className="text-sm sm:text-[15.5px] text-[#91A0B8] leading-relaxed max-w-2xl"
            >
              I'm currently working at <span className="text-cyan-300 font-medium">Sygitech</span>, supporting <span className="text-[#F5F7FA] font-medium">SabPaisa</span> payment products. My work involves AWS infrastructure management, Terraform-based provisioning, container orchestration, CI/CD automation, disaster recovery and DevSecOps practices.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.45, delay: 0.28 }}
              className="text-sm sm:text-[15.5px] text-[#91A0B8] leading-relaxed max-w-2xl"
            >
              I enjoy solving complex infrastructure challenges, improving deployment workflows and building reliable systems through automation, observability and cloud-native technologies.
            </motion.p>
          </div>

          {/* RIGHT: Compact Premium Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 w-full max-w-md mx-auto lg:ml-auto lg:mr-0"
          >
            <TiltCard className="rounded-2xl">
              <div className="rounded-2xl p-6 glass-card gradient-border-subtle border border-cyan-500/25 shadow-[0_20px_50px_-24px_rgba(6,182,212,0.45)]">
                <div className="flex items-center gap-4 mb-5">
                  <div className="relative w-18 h-18 sm:w-20 sm:h-20 rounded-2xl bg-[#080D18] border border-cyan-400/45 overflow-hidden shrink-0 flex items-center justify-center shadow-[0_0_24px_-6px_rgba(34,211,238,0.5)]">
                    {avatarUrl ? (
                      <img
                        src={avatarUrl}
                        alt={`${PROFILE.name} profile`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <User className="w-8 h-8 text-cyan-300" aria-hidden="true" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xl font-bold text-[#F5F7FA] leading-snug">
                      {PROFILE.name}
                    </h3>
                    <p className="text-sm font-medium text-cyan-300">
                      DevOps Engineer
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-500/30 text-emerald-300 text-[11px] font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      {PROFILE.availability}
                    </span>
                  </div>
                </div>

                <div className="rounded-xl bg-[#080D18]/80 border border-slate-800/90 px-4 py-3 mb-4">
                  <p className="text-xs font-mono text-sky-200 leading-relaxed text-center">
                    AWS Cloud | Kubernetes | Terraform | GitOps
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="rounded-xl bg-[#0D1524]/90 border border-slate-800 p-3">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
                      Location
                    </div>
                    <p className="font-semibold text-[#F5F7FA] mt-1">India</p>
                  </div>
                  <div className="rounded-xl bg-[#0D1524]/90 border border-slate-800 p-3">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                      <Briefcase className="w-3.5 h-3.5 text-teal-400" aria-hidden="true" />
                      Focus
                    </div>
                    <p className="font-semibold text-[#F5F7FA] mt-1 truncate">SabPaisa (Sygitech)</p>
                  </div>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* Experience Highlights (3 Compact Cards) */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.value}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="rounded-2xl px-5 py-4 glass-card glass-card-hover text-center sm:text-left"
            >
              <p className="font-display font-extrabold text-xl sm:text-2xl gradient-text-cyan-teal">
                {item.value}
              </p>
              <p className="text-xs sm:text-sm text-[#91A0B8] mt-1">{item.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Engineering Focus (4 Balanced Mini-Cards) */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {FOCUS_CARDS.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="rounded-2xl p-5 glass-card glass-card-hover hover:-translate-y-0.5 flex flex-col h-full"
              >
                <div
                  className={`w-10 h-10 rounded-xl border flex items-center justify-center mb-4 shrink-0 ${card.accent}`}
                >
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-[15px] font-bold text-[#F5F7FA] mb-1.5">
                  {card.title}
                </h3>
                <p className="text-xs text-[#91A0B8] leading-relaxed">
                  {card.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Compact Animated Professional Journey Timeline */}
        <div className="mt-10 rounded-2xl p-6 glass-card border border-slate-800/90">
          <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-cyan-300 mb-6">
            <Briefcase className="w-3.5 h-3.5" aria-hidden="true" />
            Professional Journey
          </div>

          <div className="relative">
            {/* Drawing horizontal connecting line (desktop) */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="hidden md:block origin-left absolute top-[9px] left-2 right-2 h-px bg-gradient-to-r from-slate-700 via-cyan-500/70 to-teal-400"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
              {JOURNEY.map((step, idx) => (
                <motion.div
                  key={step.company}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.4, delay: idx * 0.12 }}
                  className="flex md:flex-col items-start gap-3"
                >
                  <span
                    className={`w-[18px] h-[18px] rounded-full border-2 shrink-0 flex items-center justify-center mt-0.5 md:mt-0 ${
                      step.current
                        ? 'border-cyan-400 bg-[#080D18] shadow-[0_0_14px_rgba(34,211,238,0.85)]'
                        : 'border-slate-600 bg-[#080D18]'
                    }`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        step.current ? 'bg-cyan-400 animate-pulse' : 'bg-slate-400'
                      }`}
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-cyan-300">
                      {step.period}
                    </p>
                    <p className="text-sm font-bold text-[#F5F7FA] mt-0.5">
                      {step.company}
                    </p>
                    <p className="text-xs text-[#91A0B8] mt-0.5">{step.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
