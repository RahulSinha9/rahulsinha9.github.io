import { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Terminal as TerminalIcon } from 'lucide-react';

interface TerminalLine {
  type: 'cmd' | 'out' | 'success' | 'tableHeader' | 'tableRow' | 'blank';
  text: string;
}

type TabKey = 'infra' | 'docker' | 'k8s' | 'cicd';

const TABS: { key: TabKey; label: string; path: string; lines: TerminalLine[] }[] = [
  {
    key: 'infra',
    label: 'Infrastructure',
    path: '~/terraform/prod',
    lines: [
      { type: 'cmd', text: 'terraform init' },
      { type: 'out', text: 'Initializing provider plugins (hashicorp/aws)...' },
      { type: 'blank', text: '' },
      { type: 'cmd', text: 'terraform plan' },
      { type: 'out', text: 'Plan: 12 to add, 0 to change, 0 to destroy.' },
      { type: 'blank', text: '' },
      { type: 'cmd', text: 'terraform apply -auto-approve' },
      { type: 'out', text: 'aws_vpc.main: Creating... [00m04s]' },
      { type: 'out', text: 'aws_eks_cluster.prod: Creation complete.' },
      { type: 'success', text: 'Infrastructure provisioning complete.' },
    ],
  },
  {
    key: 'docker',
    label: 'Docker',
    path: '~/services/api',
    lines: [
      { type: 'cmd', text: 'docker build -t application:v2.4.1 .' },
      { type: 'out', text: 'Step 1/8 : FROM python:3.12-slim' },
      { type: 'out', text: 'Successfully built a84f92c1e0b3' },
      { type: 'blank', text: '' },
      { type: 'cmd', text: 'trivy image application:v2.4.1' },
      { type: 'success', text: '0 CRITICAL vulnerabilities detected.' },
      { type: 'blank', text: '' },
      { type: 'cmd', text: 'docker push registry/application:v2.4.1' },
      { type: 'success', text: 'Image pushed successfully.' },
    ],
  },
  {
    key: 'k8s',
    label: 'Kubernetes',
    path: '~/k8s/production',
    lines: [
      { type: 'cmd', text: 'kubectl apply -f k8s/deployment.yaml' },
      { type: 'out', text: 'deployment.apps/application-api configured' },
      { type: 'blank', text: '' },
      { type: 'cmd', text: 'kubectl get pods' },
      { type: 'tableHeader', text: 'NAME                 STATUS' },
      { type: 'tableRow', text: 'application-api      Running' },
      { type: 'tableRow', text: 'application-worker   Running' },
      { type: 'tableRow', text: 'monitoring-agent     Running' },
      { type: 'blank', text: '' },
      { type: 'success', text: 'Deployment successful.' },
    ],
  },
  {
    key: 'cicd',
    label: 'CI/CD',
    path: '~/pipelines/deploy',
    lines: [
      { type: 'cmd', text: 'git push origin main' },
      { type: 'out', text: 'Triggering pipeline #482...' },
      { type: 'blank', text: '' },
      { type: 'cmd', text: 'run-stage test && sonar-scan' },
      { type: 'success', text: 'Quality Gate: PASSED' },
      { type: 'blank', text: '' },
      { type: 'cmd', text: 'run-stage sbom && blue-green-deploy' },
      { type: 'out', text: 'Shifting traffic 100% -> green revision' },
      { type: 'success', text: 'Release verified. Zero downtime.' },
    ],
  },
];

export function TerminalWindow() {
  const [activeTab, setActiveTab] = useState<TabKey>('infra');
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [paused, setPaused] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const tabData = TABS.find((t) => t.key === activeTab) ?? TABS[0];
  const script = tabData.lines;

  const reset = () => {
    setLineIndex(0);
    setCharIndex(0);
    setCompleted(false);
  };

  const selectTab = (key: TabKey) => {
    setActiveTab(key);
    setLineIndex(0);
    setCharIndex(0);
    setCompleted(false);
    setPaused(false);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lineIndex, charIndex, activeTab]);

  useEffect(() => {
    if (paused) return;

    if (completed) {
      const autoReplay = setTimeout(reset, 3600);
      return () => clearTimeout(autoReplay);
    }

    const current = script[lineIndex];
    if (!current) {
      setCompleted(true);
      return;
    }

    if (current.type === 'blank') {
      const t = setTimeout(() => {
        setLineIndex((i) => i + 1);
        setCharIndex(0);
      }, 90);
      return () => clearTimeout(t);
    }

    if (current.type === 'cmd') {
      if (charIndex < current.text.length) {
        const t = setTimeout(() => setCharIndex((c) => c + 1), 24);
        return () => clearTimeout(t);
      }
      const t = setTimeout(() => {
        setLineIndex((i) => i + 1);
        setCharIndex(0);
      }, 240);
      return () => clearTimeout(t);
    }

    const t = setTimeout(() => {
      setLineIndex((i) => i + 1);
      setCharIndex(0);
    }, current.type === 'success' ? 280 : 120);
    return () => clearTimeout(t);
  }, [lineIndex, charIndex, completed, paused, script]);

  return (
    <div className="relative rounded-2xl overflow-hidden border border-cyan-500/25 bg-[#09101E]/95 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85),0_0_44px_-16px_rgba(6,182,212,0.4)] backdrop-blur-xl">
      {/* Top chrome */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0F192B] border-b border-slate-800/90 gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/85 shrink-0" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400/85 shrink-0" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/85 shrink-0" />
          <span className="ml-2 inline-flex items-center gap-1.5 text-[11px] font-mono text-[#91A0B8] truncate">
            <TerminalIcon className="w-3.5 h-3.5 text-cyan-400 shrink-0" aria-hidden="true" />
            rahul@cloud: {tabData.path}
          </span>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            title={paused ? 'Resume animation' : 'Pause animation'}
            aria-label={paused ? 'Resume terminal animation' : 'Pause terminal animation'}
            className="inline-flex items-center gap-1 text-[11px] font-mono text-[#91A0B8] hover:text-cyan-300 transition-colors px-2 py-0.5 rounded hover:bg-slate-800 cursor-pointer"
          >
            {paused ? (
              <>
                <Play className="w-3 h-3" aria-hidden="true" />
                <span className="hidden sm:inline">Resume</span>
              </>
            ) : (
              <>
                <Pause className="w-3 h-3" aria-hidden="true" />
                <span className="hidden sm:inline">Pause</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setPaused(false);
              reset();
            }}
            title="Replay terminal demo"
            aria-label="Replay terminal animation"
            className="inline-flex items-center gap-1 text-[11px] font-mono text-[#91A0B8] hover:text-cyan-300 transition-colors px-2 py-0.5 rounded hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" aria-hidden="true" />
            <span className="hidden sm:inline">Replay</span>
          </button>
        </div>
      </div>

      {/* Interactive Tabs */}
      <div
        role="tablist"
        aria-label="Terminal workflow tabs"
        className="flex items-center gap-1 px-3 py-2 bg-[#0B1424] border-b border-slate-800/80 overflow-x-auto [scrollbar-width:none]"
      >
        {TABS.map((tab) => {
          const active = tab.key === activeTab;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => selectTab(tab.key)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-mono whitespace-nowrap transition-all cursor-pointer border ${
                active
                  ? 'bg-cyan-500/15 text-cyan-200 border-cyan-400/45'
                  : 'text-slate-400 border-transparent hover:text-slate-200 hover:bg-slate-800/60'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Body (fixed height with auto-scroll so layout never shifts) */}
      <div
        ref={scrollRef}
        className="p-4 sm:p-5 font-mono text-[11.5px] sm:text-[12.5px] leading-relaxed h-[265px] sm:h-[285px] overflow-y-auto overflow-x-auto [scrollbar-width:thin]"
      >
        {script.slice(0, lineIndex + 1).map((line, idx) => {
          const isCurrent = idx === lineIndex && !completed;
          const displayText =
            line.type === 'cmd' && isCurrent ? line.text.slice(0, charIndex) : line.text;

          if (line.type === 'blank') return <div key={idx} className="h-2" />;

          if (line.type === 'cmd') {
            return (
              <div key={idx} className="flex items-center gap-2 whitespace-pre">
                <span className="text-cyan-400 select-none">$</span>
                <span className="text-[#F5F7FA]">{displayText}</span>
                {isCurrent && (
                  <span className="inline-block w-2 h-4 bg-cyan-400 animate-pulse rounded-[1px]" />
                )}
              </div>
            );
          }

          if (line.type === 'success') {
            return (
              <div key={idx} className="text-emerald-400 font-medium whitespace-pre">
                ✓ {line.text}
              </div>
            );
          }

          if (line.type === 'tableHeader') {
            return (
              <div key={idx} className="text-slate-400 font-semibold mt-0.5 whitespace-pre">
                {line.text}
              </div>
            );
          }

          if (line.type === 'tableRow') {
            const [name, status] = line.text.split(/\s{2,}/);
            return (
              <div key={idx} className="flex whitespace-pre">
                <span className="text-sky-200 w-[21ch] inline-block">{name}</span>
                <span className="inline-flex items-center gap-1.5 text-emerald-400">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  {status}
                </span>
              </div>
            );
          }

          return (
            <div key={idx} className="text-[#91A0B8] whitespace-pre">
              {line.text}
            </div>
          );
        })}

        {completed && (
          <div className="flex items-center gap-2 mt-1">
            <span className="text-cyan-400 select-none">$</span>
            <span className="inline-block w-2 h-4 bg-cyan-400 animate-pulse rounded-[1px]" />
          </div>
        )}
      </div>

      {/* Footer note */}
      <div className="px-4 py-2 bg-[#0D1524] border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-400">
        <span className="inline-flex items-center gap-1.5">
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              paused ? 'bg-amber-400' : 'bg-emerald-400 animate-pulse'
            }`}
          />
          Simulated workflow preview
        </span>
        <span className="text-cyan-400/85">{paused ? 'Paused' : 'Auto-replay enabled'}</span>
      </div>
    </div>
  );
}
