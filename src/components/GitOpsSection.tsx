import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Box,
  CheckCircle2,
  Container,
  FileCode2,
  GitMerge,
  GitPullRequest,
  Github,
  Info,
  Package,
  Pause,
  Play,
  RotateCcw,
  ScanSearch,
  Server,
  ShieldAlert,
  UserCheck,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';

interface PipelineStage {
  id: string;
  label: string;
  short: string;
  tag: string;
  icon: LucideIcon;
  summary: string;
  role: string;
  tech: string;
  input: string;
  output: string;
  statusMsg: string;
  log: string;
  dwellMs: number;
}

const PIPELINE_STAGES: PipelineStage[] = [
  {
    id: 'dev',
    label: 'Developer',
    short: 'Developer',
    tag: 'Source',
    icon: UserCheck,
    summary: 'Commits application code, Terraform modules, or Kubernetes manifests.',
    role: 'Initiates a versioned, traceable change.',
    tech: 'Git, IDE, HCL, YAML',
    input: 'Feature or infra change',
    output: 'Signed Git commit',
    statusMsg: 'Commit detected',
    log: 'git commit -m "feat: update api deployment v2.4.1"',
    dwellMs: 1250,
  },
  {
    id: 'git',
    label: 'GitHub / Bitbucket',
    short: 'Git Repo',
    tag: 'VCS',
    icon: Github,
    summary: 'Acts as the single source of truth for application and infrastructure state.',
    role: 'Stores protected branches and commit history.',
    tech: 'GitHub, Bitbucket',
    input: 'Git commit push',
    output: 'Webhook trigger event',
    statusMsg: 'Commit detected',
    log: 'Webhook dispatched for branch main (sha: a84f92c)',
    dwellMs: 1350,
  },
  {
    id: 'pr',
    label: 'Pull Request',
    short: 'Pull Request',
    tag: 'Approval',
    icon: GitPullRequest,
    summary: 'Peer review, branch protection checks, and approval gates before merging.',
    role: 'Prevents unreviewed changes from reaching production.',
    tech: 'PR Reviews, Branch Policies',
    input: 'Feature branch diff',
    output: 'Approved merge to target branch',
    statusMsg: 'Approval gate passed',
    log: 'PR #142 approved by 2 reviewers — merging...',
    dwellMs: 1650,
  },
  {
    id: 'ci',
    label: 'CI/CD Pipeline',
    short: 'CI/CD',
    tag: 'Build',
    icon: Workflow,
    summary: 'Runs automated build, unit tests, and linting inside reproducible runners.',
    role: 'Validates correctness early on every change.',
    tech: 'Bitbucket Pipelines, GitHub Actions, Jenkins',
    input: 'Merged source commit',
    output: 'Verified build artifacts',
    statusMsg: 'Pipeline triggered',
    log: 'pytest: 48 passed, 0 failed — lint clean',
    dwellMs: 1550,
  },
  {
    id: 'sonar',
    label: 'SonarQube',
    short: 'SonarQube',
    tag: 'SAST',
    icon: ScanSearch,
    summary: 'Performs static code analysis, maintainability checks, and quality gates.',
    role: 'Catches code smells, bugs, and security hotspots.',
    tech: 'SonarQube',
    input: 'Compiled source code',
    output: 'Quality Gate report (PASS/FAIL)',
    statusMsg: 'Quality gate passed',
    log: 'SonarQube Quality Gate: PASSED (0 critical issues)',
    dwellMs: 1600,
  },
  {
    id: 'trivy',
    label: 'Trivy Security Scan',
    short: 'Trivy Scan',
    tag: 'DevSecOps',
    icon: ShieldAlert,
    summary: 'Scans container images and dependencies for known CVEs and misconfigurations.',
    role: 'Blocks critical vulnerabilities before registry push.',
    tech: 'Trivy, SBOM',
    input: 'Container layers & lockfiles',
    output: 'CVE report & SBOM artifact',
    statusMsg: 'Security scan passed',
    log: 'Trivy scan complete: 0 CRITICAL CVEs found',
    dwellMs: 1700,
  },
  {
    id: 'docker',
    label: 'Docker Build',
    short: 'Docker Build',
    tag: 'Package',
    icon: Box,
    summary: 'Packages the application into an immutable, version-tagged container image.',
    role: 'Guarantees runtime parity across environments.',
    tech: 'Docker',
    input: 'Dockerfile & verified app',
    output: 'Tagged OCI image (v2.4.1)',
    statusMsg: 'Container packaged',
    log: 'docker build -t api:v2.4.1 . — built successfully',
    dwellMs: 1450,
  },
  {
    id: 'ecr',
    label: 'Amazon ECR',
    short: 'Amazon ECR',
    tag: 'Registry',
    icon: Package,
    summary: 'Stores encrypted, immutable container images with IAM-scoped pull access.',
    role: 'Trusted artifact registry for cluster workloads.',
    tech: 'Amazon ECR, IAM, KMS',
    input: 'Scanned Docker image',
    output: 'Pushed immutable digest',
    statusMsg: 'Image pushed to ECR',
    log: 'Image pushed to ECR (digest: sha256:7d3c...9a1e)',
    dwellMs: 1500,
  },
  {
    id: 'argocd',
    label: 'Argo CD / GitOps',
    short: 'Argo CD',
    tag: 'Concept',
    icon: GitMerge,
    summary: 'Conceptual GitOps controller reconciling desired Git state with cluster state.',
    role: 'Continuously detects drift and syncs manifests (conceptual).',
    tech: 'Argo CD (ecosystem concept), Helm, YAML',
    input: 'Updated Git manifest digest',
    output: 'Synced Kubernetes resources',
    statusMsg: 'Argo CD sync initiated',
    log: 'Argo CD (demo): Synced desired state -> Healthy',
    dwellMs: 1800,
  },
  {
    id: 'eks',
    label: 'Kubernetes / Amazon EKS',
    short: 'EKS Cluster',
    tag: 'Runtime',
    icon: Container,
    summary: 'Executes rolling or blue-green deployment updates across healthy worker nodes.',
    role: 'Orchestrates scaling, self-healing, and traffic routing.',
    tech: 'Kubernetes, Amazon EKS, HPA',
    input: 'Synced Deployment manifest',
    output: 'Running healthy pods',
    statusMsg: 'Pods rolling out',
    log: 'Rollout complete: 4/4 pods Running and Ready',
    dwellMs: 1750,
  },
  {
    id: 'obs',
    label: 'Prometheus / Grafana',
    short: 'Monitoring',
    tag: 'Verify',
    icon: Activity,
    summary: 'Scrapes post-release metrics and surfaces dashboards and alerting signals.',
    role: 'Confirms healthy latency, traffic, and error rates.',
    tech: 'Prometheus, Grafana, CloudWatch',
    input: 'Runtime telemetry & metrics',
    output: 'Release health confirmation',
    statusMsg: 'Deployment healthy',
    log: 'Health verified: 0 firing alerts, error rate nominal',
    dwellMs: 1500,
  },
];

const PRINCIPLES = [
  {
    title: 'Git as Single Source of Truth',
    desc: 'Every environment definition, pipeline config, and deployment manifest is stored and versioned in Git.',
  },
  {
    title: 'Declarative Configuration',
    desc: 'Infrastructure and workloads are defined with Terraform, Helm, and YAML for predictable reconciliation.',
  },
  {
    title: 'PR-Based Deployment Approvals',
    desc: 'Production and DR changes pass through peer review and pull-request gates before automation runs.',
  },
  {
    title: 'Traceability & Rollback Strategies',
    desc: 'Every release ties directly to a commit SHA, enabling fast auditing and automated blue-green rollback.',
  },
];

export function GitOpsSection() {
  const [selectedIdx, setSelectedIdx] = useState<number>(8);
  const [activeIdx, setActiveIdx] = useState<number>(-1);
  const [running, setRunning] = useState<boolean>(false);
  const [paused, setPaused] = useState<boolean>(false);
  const [completed, setCompleted] = useState<boolean>(false);
  const logRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = logRef.current;
    if (el && activeIdx >= 0) {
      el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
    }
  }, [activeIdx]);

  const startDeployment = () => {
    setActiveIdx(0);
    setSelectedIdx(0);
    setCompleted(false);
    setPaused(false);
    setRunning(true);
  };

  const resetDeployment = () => {
    setRunning(false);
    setPaused(false);
    setCompleted(false);
    setActiveIdx(-1);
  };

  useEffect(() => {
    if (!running || paused) return;
    const dwell = activeIdx >= 0 ? PIPELINE_STAGES[activeIdx].dwellMs : 1200;

    if (activeIdx >= PIPELINE_STAGES.length - 1) {
      const doneTimer = setTimeout(() => {
        setRunning(false);
        setCompleted(true);
      }, dwell);
      return () => clearTimeout(doneTimer);
    }

    const timer = setTimeout(() => {
      const next = activeIdx + 1;
      setActiveIdx(next);
      setSelectedIdx(next);
    }, dwell);

    return () => clearTimeout(timer);
  }, [running, paused, activeIdx]);

  const progressPct = completed
    ? 100
    : activeIdx < 0
    ? 0
    : ((activeIdx + 1) / PIPELINE_STAGES.length) * 100;

  const podsReadyCount = completed
    ? 4
    : activeIdx >= 10
    ? 4
    : activeIdx === 9
    ? 3
    : activeIdx === 8
    ? 1
    : 0;

  const argoStatus = completed || activeIdx >= 9
    ? 'Synced & Healthy'
    : activeIdx === 8
    ? 'Syncing Manifests...'
    : activeIdx >= 1
    ? 'Change Detected'
    : 'Awaiting Commit';

  const currentStage = PIPELINE_STAGES[selectedIdx];
  const currentStatus = completed
    ? 'Deployment healthy — all 11 stages complete'
    : activeIdx >= 0
    ? `Stage ${String(activeIdx + 1).padStart(2, '0')} / ${PIPELINE_STAGES.length} · ${PIPELINE_STAGES[activeIdx].statusMsg}`
    : 'Ready — click "Start Deployment" to simulate a release.';
  const executedLogs =
    activeIdx >= 0 ? PIPELINE_STAGES.slice(0, activeIdx + 1) : [];

  return (
    <section
      id="gitops"
      className="relative py-20 lg:py-28 border-t border-slate-800/60 overflow-hidden"
    >
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[380px] rounded-full bg-cyan-500/7 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="GitOps Engineering"
          title="GitOps — Infrastructure as Code Meets Continuous Delivery."
          description="Version-controlled infrastructure, pull-request approval workflows, automated CI/CD pipelines, and traceable rollbacks — keeping production and disaster recovery consistent."
          align="center"
        />

        {/* Upgraded Interactive GitOps Delivery Architecture */}
        <div className="rounded-3xl p-5 sm:p-7 glass-card gradient-border-subtle">
          {/* Control Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-800/85">
            <div>
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-cyan-300 uppercase tracking-widest">
                <FileCode2 className="w-4 h-4" aria-hidden="true" />
                Deployment Pipeline
                <span className="px-2 py-0.5 rounded-full text-[10px] bg-amber-500/12 text-amber-300 border border-amber-500/30 normal-case tracking-normal">
                  Simulated Demonstration
                </span>
              </div>
              <p className="text-xs text-[#91A0B8] mt-1 font-mono">
                {currentStatus}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={startDeployment}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold text-[#080D18] bg-gradient-to-r from-cyan-400 to-teal-300 hover:brightness-110 transition-all cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
                Start Deployment
              </button>
              <button
                type="button"
                disabled={!running}
                onClick={() => setPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono text-slate-200 bg-[#080D18] border border-slate-700 hover:border-cyan-500/40 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
                {paused ? 'Resume' : 'Pause'}
              </button>
              <button
                type="button"
                onClick={resetDeployment}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-mono text-slate-300 bg-[#080D18] border border-slate-700 hover:border-cyan-500/40 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>

          {/* 11-Stage Animated Pipeline Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-6 gap-3">
            {PIPELINE_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isSelected = selectedIdx === idx;
              const isActive = activeIdx === idx && !completed;
              const isDone = completed || (activeIdx > idx && activeIdx !== -1);

              return (
                <motion.button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  whileHover={{ y: -2 }}
                  className={`relative text-left p-3.5 rounded-xl border transition-all duration-500 ease-in-out cursor-pointer will-change-transform ${
                    isActive
                      ? 'bg-cyan-500/14 border-cyan-400/80 shadow-[0_0_22px_-8px_rgba(34,211,238,0.6)] scale-[1.015]'
                      : isDone
                      ? 'bg-emerald-500/8 border-emerald-500/35'
                      : isSelected
                      ? 'bg-[#111D2E] border-cyan-400/50'
                      : 'bg-[#080D18]/80 border-slate-800 hover:border-cyan-500/35'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2.5">
                    <span className="text-[10px] font-mono text-slate-400">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {isDone ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    ) : isActive ? (
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-[0_0_8px_rgba(34,211,238,0.9)]" />
                    ) : (
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-slate-800/80 text-slate-400 border border-slate-700/70">
                        {stage.tag}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <div
                      className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 border ${
                        isActive
                          ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-300'
                          : isDone
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                          : 'bg-[#0D1524] border-slate-700/70 text-slate-300'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-[#F5F7FA] leading-tight">
                      {stage.short}
                    </span>
                  </div>

                  {idx < PIPELINE_STAGES.length - 1 && (
                    <ArrowRight
                      className={`hidden xl:block absolute -right-2.5 top-1/2 -translate-y-1/2 w-3 h-3 z-10 pointer-events-none ${
                        isDone || isActive ? 'text-cyan-400' : 'text-slate-600'
                      }`}
                      aria-hidden="true"
                    />
                  )}
                </motion.button>
              );
            })}
          </div>

          {/* Flowing Progress Rail */}
          <div className="relative mt-5 h-2 rounded-full bg-slate-800/90 overflow-hidden">
            <motion.div
              className={`h-full ${
                completed
                  ? 'bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400'
                  : 'bg-gradient-to-r from-cyan-400 via-blue-500 to-teal-300'
              }`}
              initial={false}
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            />
            {!completed && (
              <motion.div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                animate={{ x: ['-100%', '1400%'] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'linear' }}
              />
            )}
          </div>

          {/* Synchronized Live Execution Log Panel */}
          <div className="mt-4 rounded-xl bg-[#070C16]/95 border border-slate-800/90 px-4 py-3 font-mono text-[11px] leading-relaxed">
            <div className="flex items-center justify-between gap-2 pb-2 mb-2 border-b border-slate-800/80">
              <span className="text-[10px] uppercase tracking-widest text-slate-400">
                Simulated Execution Log
              </span>
              <span
                className={`text-[10px] ${
                  completed
                    ? 'text-emerald-400 font-semibold'
                    : running && !paused
                    ? 'text-cyan-300'
                    : 'text-slate-500'
                }`}
              >
                {completed ? '✓ Deployment healthy' : running && !paused ? 'Running...' : paused ? 'Paused' : 'Idle'}
              </span>
            </div>
            <div
              ref={logRef}
              className="h-[108px] overflow-y-auto space-y-1 [scrollbar-width:thin]"
            >
              {executedLogs.length === 0 ? (
                <p className="text-slate-500">$ awaiting deployment trigger...</p>
              ) : (
                executedLogs.map((entry, i) => (
                  <motion.p
                    key={entry.id}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3 }}
                    className="whitespace-pre-wrap"
                  >
                    <span className="text-emerald-400 mr-2">
                      [{String(i + 1).padStart(2, '0')}]
                    </span>
                    <span className="text-cyan-300 mr-2">{entry.statusMsg}</span>
                    <span className="text-slate-400">— {entry.log}</span>
                  </motion.p>
                ))
              )}
            </div>
          </div>

          {/* Stage Detail Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStage.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 rounded-2xl p-4 sm:p-5 bg-[#080D18]/90 border border-cyan-500/25 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start min-h-[124px]"
            >
              <div className="lg:col-span-6">
                <p className="text-[10px] font-mono uppercase tracking-widest text-cyan-300">
                  Stage {String(selectedIdx + 1).padStart(2, '0')} · {currentStage.tag}
                </p>
                <h3 className="text-lg font-bold text-[#F5F7FA] mt-1">{currentStage.label}</h3>
                <p className="text-sm text-[#91A0B8] mt-1">{currentStage.summary}</p>
                <p className="text-xs text-slate-300 mt-2">
                  <strong className="text-cyan-200">Role:</strong> {currentStage.role}
                </p>
              </div>
              <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
                <div className="rounded-xl p-3 bg-[#0D1524] border border-slate-800">
                  <p className="text-[10px] font-mono text-slate-400 uppercase">Tech</p>
                  <p className="text-sky-200 mt-1 font-medium">{currentStage.tech}</p>
                </div>
                <div className="rounded-xl p-3 bg-[#0D1524] border border-slate-800">
                  <p className="text-[10px] font-mono text-slate-400 uppercase">Input</p>
                  <p className="text-slate-200 mt-1">{currentStage.input}</p>
                </div>
                <div className="rounded-xl p-3 bg-[#0D1524] border border-slate-800">
                  <p className="text-[10px] font-mono text-slate-400 uppercase">Output</p>
                  <p className="text-emerald-300 mt-1">{currentStage.output}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Bottom Pair: Argo CD Conceptual Sync + Kubernetes Rollout Visualizer */}
          <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Argo CD Conceptual Visualization */}
            <div className="rounded-2xl p-4 bg-[#080D18]/85 border border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#F5F7FA]">
                  <GitMerge className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                  Argo CD Sync Flow (Conceptual)
                </span>
                <span
                  className={`text-[10px] font-mono px-2 py-0.5 rounded-full border ${
                    argoStatus === 'Synced & Healthy'
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35'
                      : 'bg-cyan-500/12 text-cyan-200 border-cyan-500/30'
                  }`}
                >
                  {argoStatus}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px] font-mono">
                {['Git Repo', 'Desired State', 'Argo CD Sync', 'K8s Cluster'].map((step, i) => (
                  <div
                    key={step}
                    className={`rounded-lg px-2 py-2.5 border ${
                      completed || activeIdx >= 8 + Math.min(i, 1)
                        ? 'bg-cyan-500/12 border-cyan-400/45 text-cyan-200'
                        : 'bg-[#0D1524] border-slate-800 text-slate-400'
                    }`}
                  >
                    {step}
                  </div>
                ))}
              </div>
            </div>

            {/* Kubernetes Cluster Rollout Visualizer */}
            <div className="rounded-2xl p-4 bg-[#080D18]/85 border border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#F5F7FA]">
                  <Server className="w-4 h-4 text-teal-400" aria-hidden="true" />
                  Kubernetes Rollout (Demo Cluster)
                </span>
                <span className="text-[10px] font-mono text-emerald-300">
                  {podsReadyCount} / 4 Pods Running
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {['worker-node-1', 'worker-node-2'].map((node, ni) => (
                  <div key={node} className="rounded-lg p-2.5 bg-[#0D1524] border border-slate-800">
                    <p className="text-[10px] font-mono text-slate-400 mb-2">{node}</p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {[0, 1].map((pi) => {
                        const idx = ni * 2 + pi;
                        const up = idx < podsReadyCount;
                        return (
                          <div
                            key={pi}
                            className={`rounded px-2 py-1 text-[10px] font-mono text-center border transition-all duration-300 ${
                              up
                                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                                : 'bg-slate-900 border-slate-800 text-slate-600'
                            }`}
                          >
                            {up ? 'pod: up' : 'waiting'}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Core GitOps Principles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {PRINCIPLES.map((item) => (
            <div key={item.title} className="rounded-2xl p-5 glass-card glass-card-hover">
              <div className="flex items-center gap-2 text-cyan-300 mb-2">
                <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                <h3 className="text-sm font-bold text-[#F5F7FA]">{item.title}</h3>
              </div>
              <p className="text-xs text-[#91A0B8] leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Ecosystem Concept Note */}
        <div className="mt-6 rounded-xl px-4 py-3 bg-[#0D1524] border border-slate-800 flex items-start gap-3 text-xs text-[#91A0B8]">
          <Info className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <span className="text-[#F5F7FA] font-medium">Ecosystem context:</span> My hands-on GitOps workflow uses Git branches, pull-request approvals, Bitbucket Pipelines / GitHub Actions, Terraform, and automated rollbacks. Pull-based reconciliation tools such as <span className="text-slate-200">Argo CD</span> and <span className="text-slate-200">Flux</span> are shown above as conceptual CNCF GitOps ecosystem stages, not claimed production integrations.
          </p>
        </div>
      </div>
    </section>
  );
}
