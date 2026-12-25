import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Cloud,
  Database,
  GitBranch,
  Globe,
  Lock,
  RefreshCw,
  Server,
  Shield,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';

type ArchKey = 'aws' | 'cicd' | 'dr';

const TABS: { key: ArchKey; label: string; subtitle: string }[] = [
  { key: 'aws', label: 'Architecture A — AWS Production', subtitle: 'Multi-AZ VPC, ECS/EKS & Aurora RDS' },
  { key: 'cicd', label: 'Architecture B — CI/CD Pipeline', subtitle: 'Build, Scan, Package & Deploy' },
  { key: 'dr', label: 'Architecture C — Disaster Recovery', subtitle: 'Cross-Region RDS & Scheduled Automation' },
];

export function ArchitectureShowcase() {
  const [active, setActive] = useState<ArchKey>('aws');

  return (
    <section
      id="architecture"
      className="relative py-20 lg:py-28 bg-[#0D1524]/45 border-t border-slate-800/60"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Architecture Showcase"
          title="Reference Cloud Architectures."
          description="Conceptual diagrams illustrating production AWS layouts, automated delivery pipelines, and cross-region disaster recovery patterns. No client IPs, account IDs, or confidential details are exposed."
        />

        {/* Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-8">
          {TABS.map((tab) => {
            const isActive = active === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActive(tab.key)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500/12 border-cyan-400/55 shadow-[0_0_24px_-10px_rgba(34,211,238,0.55)]'
                    : 'bg-[#111D2E]/60 border-slate-800 hover:border-slate-600'
                }`}
              >
                <p
                  className={`text-sm font-bold ${
                    isActive ? 'text-cyan-200' : 'text-[#F5F7FA]'
                  }`}
                >
                  {tab.label}
                </p>
                <p className="text-xs text-[#91A0B8] mt-1">{tab.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Interactive Diagram Surface */}
        <div className="rounded-3xl p-4 sm:p-6 lg:p-10 glass-card gradient-border-subtle bg-dot-pattern max-w-full">
          <AnimatePresence mode="wait">
            {active === 'aws' && (
              <motion.div
                key="aws"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="w-full min-w-0 max-w-full"
              >
                {/* Top ingress chain: vertical on mobile, horizontal on tablet/desktop */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2 sm:gap-3 mb-6 sm:mb-8">
                  {[
                    { icon: Globe, label: 'Internet', sub: 'HTTPS / TLS' },
                    { icon: Cloud, label: 'Route 53', sub: 'DNS Routing' },
                    { icon: Shield, label: 'Application LB', sub: 'Public Subnet' },
                  ].map((node, i) => {
                    const Icon = node.icon;
                    return (
                      <div key={node.label} className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 min-w-0">
                        <div className="w-full sm:w-auto min-w-0 rounded-xl bg-[#080D18]/90 border border-cyan-500/35 px-3.5 py-2.5 sm:px-4 sm:py-3 flex items-center gap-3">
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 shrink-0" aria-hidden="true" />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#F5F7FA] leading-snug break-words">{node.label}</p>
                            <p className="text-[10px] font-mono text-[#91A0B8] leading-snug">{node.sub}</p>
                          </div>
                        </div>
                        {i < 2 && (
                          <ArrowRight
                            className="w-4 h-4 text-cyan-400/70 rotate-90 sm:rotate-0 shrink-0"
                            aria-hidden="true"
                          />
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* VPC boundary */}
                <div className="rounded-2xl border border-dashed border-cyan-500/40 bg-[#080D18]/55 p-3.5 sm:p-5 min-w-0 max-w-full">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-4">
                    <span className="text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-cyan-300 break-words">
                      AWS VPC (Multi-Availability Zone)
                    </span>
                    <span className="text-[10px] font-mono text-slate-400 leading-snug">
                      Security Groups · IAM Least Privilege · NAT Gateway
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4">
                    {['Availability Zone A', 'Availability Zone B'].map((az) => (
                      <div
                        key={az}
                        className="min-w-0 rounded-xl border border-slate-700/70 bg-[#0D1524]/85 p-3 sm:p-4 space-y-2.5 sm:space-y-3"
                      >
                        <p className="text-[10.5px] sm:text-[11px] font-mono text-slate-300 uppercase tracking-wider">
                          {az}
                        </p>
                        <div className="rounded-lg bg-[#111D2E] border border-blue-500/30 p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                          <span className="text-xs font-medium text-sky-200">Public Subnet</span>
                          <span className="text-[10px] font-mono text-slate-400">ALB / NAT Gateway</span>
                        </div>
                        <div className="rounded-lg bg-[#111D2E] border border-cyan-500/30 p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F7FA]">
                            <Server className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
                            Private App Subnet
                          </span>
                          <span className="text-[10px] font-mono text-cyan-300">ECS Fargate / EKS</span>
                        </div>
                        <div className="rounded-lg bg-[#111D2E] border border-teal-500/30 p-2.5 sm:p-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5F7FA]">
                            <Database className="w-3.5 h-3.5 text-teal-400 shrink-0" aria-hidden="true" />
                            Private Data Subnet
                          </span>
                          <span className="text-[10px] font-mono text-teal-300">RDS Aurora</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[10.5px] sm:text-[11px] font-mono text-slate-300">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111D2E] border border-slate-700">
                      <Lock className="w-3 h-3 text-cyan-400 shrink-0" aria-hidden="true" /> IAM Policies
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111D2E] border border-slate-700">
                      <Shield className="w-3 h-3 text-blue-400 shrink-0" aria-hidden="true" /> Security Groups
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111D2E] border border-slate-700 text-center">
                      <Cloud className="w-3 h-3 text-teal-400 shrink-0" aria-hidden="true" /> CloudWatch · Prometheus · Grafana
                    </span>
                  </div>
                </div>
              </motion.div>
            )}

            {active === 'cicd' && (
              <motion.div
                key="cicd"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-2 sm:grid-cols-4 gap-4"
              >
                {[
                  { step: '01', name: 'Git Repository', desc: 'Branch & PR workflows' },
                  { step: '02', name: 'CI Pipeline', desc: 'Bitbucket / GitHub Actions / Jenkins' },
                  { step: '03', name: 'Automated Tests', desc: 'Unit & integration checks' },
                  { step: '04', name: 'SonarQube', desc: 'SAST & quality gate' },
                  { step: '05', name: 'Trivy Scan', desc: 'Container CVE scan & SBOM' },
                  { step: '06', name: 'Docker Build', desc: 'Versioned container image' },
                  { step: '07', name: 'Amazon ECR', desc: 'Private image registry' },
                  { step: '08', name: 'ECS / EKS Deploy', desc: 'Blue-green & rollback' },
                ].map((s) => (
                  <div
                    key={s.step}
                    className="rounded-xl p-4 bg-[#080D18]/90 border border-slate-700/80 hover:border-cyan-500/45 transition-colors"
                  >
                    <span className="text-[11px] font-mono text-cyan-400">{s.step}</span>
                    <h4 className="text-sm font-bold text-[#F5F7FA] mt-1">{s.name}</h4>
                    <p className="text-xs text-[#91A0B8] mt-1">{s.desc}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {active === 'dr' && (
              <motion.div
                key="dr"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-1 lg:grid-cols-11 gap-4 items-center"
              >
                <div className="lg:col-span-4 rounded-2xl p-5 bg-[#080D18]/90 border border-cyan-500/35">
                  <p className="text-[11px] font-mono uppercase tracking-widest text-cyan-300 mb-3">
                    Production AWS Region
                  </p>
                  <div className="space-y-2.5 text-xs">
                    <div className="p-2.5 rounded-lg bg-[#111D2E] border border-slate-700 text-slate-200">
                      Terraform-Managed VPC &amp; Compute (ECS / EC2)
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#111D2E] border border-cyan-500/30 text-cyan-200">
                      Primary RDS Database Instance
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#111D2E] border border-slate-700 text-slate-200 inline-flex items-center gap-2 w-full">
                      <GitBranch className="w-3.5 h-3.5 text-cyan-400" />
                      Production Git Branch
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-3 flex flex-col items-center justify-center gap-2 text-center py-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/12 border border-cyan-500/35 text-xs font-mono text-cyan-200">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '8s' }} />
                    Cross-Region Replication
                  </div>
                  <ArrowRight className="w-5 h-5 text-cyan-400 rotate-90 lg:rotate-0" />
                  <p className="text-[11px] text-[#91A0B8]">
                    PR approval from Prod → DR Git branch
                  </p>
                </div>

                <div className="lg:col-span-4 rounded-2xl p-5 bg-[#080D18]/90 border border-teal-500/35">
                  <p className="text-[11px] font-mono uppercase tracking-widest text-teal-300 mb-3">
                    DR AWS Region
                  </p>
                  <div className="space-y-2.5 text-xs">
                    <div className="p-2.5 rounded-lg bg-[#111D2E] border border-teal-500/30 text-teal-200">
                      Replicated RDS Read Replica
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#111D2E] border border-slate-700 text-slate-200">
                      Scheduled Startup &amp; App Deployment
                    </div>
                    <div className="p-2.5 rounded-lg bg-[#111D2E] border border-slate-700 text-slate-200">
                      Scheduled Shutdown (Cost Optimization)
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
