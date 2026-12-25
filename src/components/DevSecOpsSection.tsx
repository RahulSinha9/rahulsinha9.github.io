import { motion } from 'framer-motion';
import {
  ArrowRight,
  FileCheck2,
  KeyRound,
  Lock,
  ScanSearch,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { DEVSECOPS_STEPS } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';

const SECURITY_PRACTICES = [
  {
    icon: ShieldCheck,
    title: 'IAM Least Privilege',
    desc: 'Fine-grained roles and policies scoping every workload and pipeline strictly to required AWS actions.',
  },
  {
    icon: ScanSearch,
    title: 'Container Vulnerability Scanning',
    desc: 'Automated Trivy image scanning inside CI pipelines to flag CVEs before images reach production.',
  },
  {
    icon: FileCheck2,
    title: 'SBOM Generation',
    desc: 'Software Bill of Materials artifacts created alongside builds for dependency transparency and auditing.',
  },
  {
    icon: Lock,
    title: 'SSL/TLS & Encryption at Rest',
    desc: 'End-to-end TLS termination paired with encrypted storage volumes, registries, and managed databases.',
  },
  {
    icon: ShieldAlert,
    title: 'SAST & OWASP Testing',
    desc: 'SonarQube quality gates and OWASP-focused security checks integrated into pull-request workflows.',
  },
  {
    icon: KeyRound,
    title: 'CI/CD Security Gates',
    desc: 'Mandatory review and security approvals preventing unverified code or containers from promoting.',
  },
];

export function DevSecOpsSection() {
  return (
    <section
      id="devsecops"
      className="relative py-20 lg:py-28 bg-[#0D1524]/45 border-t border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="DevSecOps"
          title="Security Integrated Into Every Deployment."
          description="Shifting security left with automated static analysis, container scanning, SBOM generation, least-privilege IAM, and gated production rollouts."
        />

        {/* Security Pipeline Strip */}
        <div className="relative overflow-hidden rounded-2xl p-5 sm:p-6 glass-card gradient-border-subtle mb-10 overflow-x-auto">
          <motion.div
            aria-hidden="true"
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ duration: 4.5, repeat: Infinity, repeatDelay: 2.5, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-cyan-400/8 to-transparent"
          />
          <div className="relative flex items-center justify-between gap-2 mb-4">
            <p className="text-[11px] font-mono uppercase tracking-widest text-cyan-300">
              Automated Security Gate Pipeline
            </p>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Shift-Left Checks
            </span>
          </div>
          <div className="relative flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5 lg:gap-2">
            {DEVSECOPS_STEPS.map((step, idx) => (
              <div key={step.id} className="flex lg:flex-1 items-center gap-2 min-w-0">
                <div className="flex-1 rounded-xl p-3.5 bg-[#080D18]/90 border border-slate-700/75 hover:border-cyan-500/45 transition-colors">
                  <span className="text-[10px] font-mono text-cyan-400">
                    0{idx + 1}
                  </span>
                  <h3 className="text-xs font-bold text-[#F5F7FA] mt-0.5 leading-snug">
                    {step.title}
                  </h3>
                  <p className="text-[11px] text-[#91A0B8] mt-1 leading-snug">
                    {step.desc}
                  </p>
                </div>
                {idx < DEVSECOPS_STEPS.length - 1 && (
                  <ArrowRight className="hidden lg:block w-3.5 h-3.5 text-cyan-400/70 shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Security Practices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SECURITY_PRACTICES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="rounded-2xl p-6 glass-card glass-card-hover"
              >
                <div className="w-10 h-10 rounded-xl bg-cyan-500/12 border border-cyan-500/30 flex items-center justify-center text-cyan-300 mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#F5F7FA]">{item.title}</h3>
                <p className="text-sm text-[#91A0B8] mt-2 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
