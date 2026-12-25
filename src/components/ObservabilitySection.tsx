import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  Bell,
  CheckCircle2,
  Cloud,
  Cpu,
  Database,
  HardDrive,
  Info,
  Layers,
  Pause,
  Play,
  RefreshCw,
  Server,
  ShieldCheck,
  Timer,
} from 'lucide-react';
import {
  AWS_SERVICES_DEMO,
  DEMO_PODS,
  INITIAL_ALERTS,
  INITIAL_SERIES,
  MONITORING_STACK,
  nextSamplePoint,
  type AlertItem,
  type TimePoint,
} from '../data/observability';
import { SectionHeader } from './SectionHeader';

type PanelTab = 'overview' | 'kubernetes' | 'aws' | 'sre' | 'alerts';

function SvgLineChart({
  title,
  unit,
  series,
  maxVal,
  xLabels,
  legend,
}: {
  title: string;
  unit: string;
  series: { label: string; color: string; values: number[] }[];
  maxVal: number;
  xLabels: string[];
  legend: { label: string; color: string; current: string }[];
}) {
  const W = 420;
  const H = 132;
  const padL = 32;
  const padR = 10;
  const padT = 10;
  const padB = 22;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const toPath = (vals: number[]) =>
    vals
      .map((v, i) => {
        const x = padL + (i / Math.max(vals.length - 1, 1)) * innerW;
        const y = padT + innerH - Math.min(v / maxVal, 1) * innerH;
        return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
      })
      .join(' ');

  return (
    <div className="rounded-2xl p-4 bg-[#080D18]/90 border border-slate-800/90 flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="text-xs font-semibold text-[#F5F7FA]">{title}</span>
        <div className="flex flex-wrap items-center gap-3">
          {legend.map((l) => (
            <span key={l.label} className="inline-flex items-center gap-1.5 text-[10px] font-mono text-slate-300">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: l.color }} />
              {l.label}: <span className="text-[#F5F7FA]">{l.current}</span>
            </span>
          ))}
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-36 overflow-hidden" role="img" aria-label={title}>
        {[0, 0.5, 1].map((t) => {
          const y = padT + innerH - t * innerH;
          return (
            <g key={t}>
              <line x1={padL} x2={W - padR} y1={y} y2={y} stroke="rgba(51,65,85,0.45)" strokeDasharray="3 3" />
              <text x={padL - 5} y={y + 3} textAnchor="end" fill="#64748b" fontSize="9" fontFamily="JetBrains Mono, monospace">
                {Math.round(maxVal * t)}
                {unit}
              </text>
            </g>
          );
        })}

        {series.map((s, idx) => (
          <motion.path
            key={s.label}
            d={toPath(s.values)}
            fill="none"
            stroke={s.color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0.4 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.9, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
            style={{ filter: `drop-shadow(0 0 4px ${s.color}66)` }}
          />
        ))}

        {[0, Math.floor(xLabels.length / 2), xLabels.length - 1].map((idx) => {
          const x = padL + (idx / Math.max(xLabels.length - 1, 1)) * innerW;
          return (
            <text
              key={idx}
              x={x}
              y={H - 5}
              textAnchor={idx === 0 ? 'start' : idx === xLabels.length - 1 ? 'end' : 'middle'}
              fill="#64748b"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              {xLabels[idx]}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

export function ObservabilitySection() {
  const [data, setData] = useState<TimePoint[]>(INITIAL_SERIES);
  const [paused, setPaused] = useState(false);
  const [tab, setTab] = useState<PanelTab>('overview');
  const [alerts, setAlerts] = useState<AlertItem[]>(INITIAL_ALERTS);
  const [lastUpdated, setLastUpdated] = useState(() => new Date().toLocaleTimeString());

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setData((prev) => [...prev.slice(1), nextSamplePoint(prev[prev.length - 1])]);
      setLastUpdated(new Date().toLocaleTimeString());
    }, 4000);
    return () => clearInterval(id);
  }, [paused]);

  const latest = data[data.length - 1];
  const xLabels = data.map((d) => d.time);
  const errorRate = (((latest.http4xx + latest.http5xx) / Math.max(latest.rpm, 1)) * 100).toFixed(2);

  const acknowledgeAlert = (id: string) => {
    setAlerts((prev) =>
      prev.map((a) => (a.id === id && a.status === 'Active' ? { ...a, status: 'Acknowledged' } : a))
    );
  };

  return (
    <section id="observability" className="relative py-20 lg:py-24 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Infrastructure Observability"
          title="Monitoring & SRE Command Center."
          description="Real-time-style infrastructure health, application performance, Kubernetes workloads, AWS Multi-AZ status, and reliability insights."
        />

        {/* Clear Simulated Telemetry Banner */}
        <div className="mb-6 rounded-xl px-4 py-3 bg-amber-500/8 border border-amber-500/25 flex items-center gap-3 text-xs text-amber-200/90">
          <Info className="w-4 h-4 shrink-0 text-amber-300" aria-hidden="true" />
          <span>
            <strong>SIMULATED DATA:</strong> All metrics, charts, pods, AWS statuses, and alerts below are bounded illustrative demo telemetry — not connected to live production systems or any employer infrastructure.
          </span>
        </div>

        {/* Main Command Center Shell */}
        <div className="rounded-3xl p-5 sm:p-7 glass-card gradient-border-subtle">
          {/* Header Bar */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-800/85">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <Activity className="w-4 h-4 text-cyan-400" aria-hidden="true" />
                <span className="text-sm font-mono font-bold tracking-wider text-[#F5F7FA]">
                  INFRASTRUCTURE OBSERVABILITY
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono uppercase bg-amber-500/15 text-amber-300 border border-amber-500/30">
                Production (SIMULATED)
              </span>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono text-cyan-300 bg-cyan-500/10 border border-cyan-500/25">
                ap-south-1
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <RefreshCw
                  className={`w-3 h-3 text-cyan-400 ${paused ? '' : 'animate-spin'}`}
                  style={{ animationDuration: '4s' }}
                  aria-hidden="true"
                />
                Updated {lastUpdated}
              </span>
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono bg-[#080D18] hover:bg-[#111D2E] border border-slate-700 hover:border-cyan-500/40 text-cyan-300 transition-colors cursor-pointer"
              >
                {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
                {paused ? 'Resume' : 'Pause'}
              </button>
            </div>
          </div>

          {/* Top 6 KPI Metric Cards */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
            {[
              { label: 'Availability', value: '99.95%', delta: '+0.02%', icon: ShieldCheck, tone: 'text-emerald-400', tip: 'Simulated uptime vs 99.9% SLO' },
              { label: 'API Latency', value: `${latest.p95} ms`, delta: 'p95', icon: Timer, tone: 'text-cyan-400', tip: '95th percentile response time' },
              { label: 'Throughput', value: `${latest.rpm.toLocaleString()}`, delta: 'req/min', icon: Server, tone: 'text-blue-400', tip: 'Total incoming HTTP requests/min' },
              { label: 'Error Rate', value: `${errorRate}%`, delta: '4xx/5xx', icon: AlertTriangle, tone: 'text-amber-400', tip: 'Combined non-2xx ratio (sample)' },
              { label: 'CPU Usage', value: `${latest.cpu}%`, delta: 'cluster', icon: Cpu, tone: 'text-cyan-300', tip: 'Aggregate CPU utilization (sample)' },
              { label: 'Memory', value: `${latest.memory}%`, delta: 'cluster', icon: HardDrive, tone: 'text-teal-400', tip: 'Aggregate memory usage (sample)' },
            ].map((m) => {
              const Icon = m.icon;
              return (
                <div
                  key={m.label}
                  title={m.tip}
                  className="rounded-xl p-3.5 bg-[#080D18]/85 border border-slate-800 hover:border-cyan-500/35 transition-colors"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[11px] text-[#91A0B8] truncate">{m.label}</span>
                    <Icon className={`w-3.5 h-3.5 shrink-0 ${m.tone}`} aria-hidden="true" />
                  </div>
                  <p className="text-lg font-extrabold font-display text-[#F5F7FA] tabular-nums leading-tight">
                    {m.value}
                  </p>
                  <p className="text-[10px] font-mono text-slate-400 mt-1">{m.delta}</p>
                </div>
              );
            })}
          </div>

          {/* Interactive Command Center Tabs */}
          <div
            role="tablist"
            aria-label="Observability dashboard views"
            className="flex items-center gap-2 overflow-x-auto pb-2 mb-6 [scrollbar-width:none]"
          >
            {(
              [
                { id: 'overview', label: 'Time-Series Graphs' },
                { id: 'kubernetes', label: 'Kubernetes (EKS Demo)' },
                { id: 'aws', label: 'AWS Cloud Health' },
                { id: 'sre', label: 'SRE & Golden Signals' },
                { id: 'alerts', label: `Alerts (${alerts.filter((a) => a.status === 'Active').length})` },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-mono whitespace-nowrap shrink-0 border transition-all cursor-pointer ${
                  tab === t.id
                    ? 'bg-cyan-500/15 text-cyan-200 border-cyan-400/50'
                    : 'bg-[#080D18]/70 text-[#91A0B8] border-slate-800 hover:border-slate-600'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {tab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-4"
              >
                <SvgLineChart
                  title="CPU & Memory Utilization"
                  unit="%"
                  maxVal={100}
                  xLabels={xLabels}
                  series={[
                    { label: 'CPU', color: '#22d3ee', values: data.map((d) => d.cpu) },
                    { label: 'Memory', color: '#3b82f6', values: data.map((d) => d.memory) },
                  ]}
                  legend={[
                    { label: 'CPU', color: '#22d3ee', current: `${latest.cpu}%` },
                    { label: 'Mem', color: '#3b82f6', current: `${latest.memory}%` },
                  ]}
                />

                <SvgLineChart
                  title="API Response Time (P50 / P95 / P99)"
                  unit="ms"
                  maxVal={320}
                  xLabels={xLabels}
                  series={[
                    { label: 'P50', color: '#2dd4bf', values: data.map((d) => d.p50) },
                    { label: 'P95', color: '#22d3ee', values: data.map((d) => d.p95) },
                    { label: 'P99', color: '#f59e0b', values: data.map((d) => d.p99) },
                  ]}
                  legend={[
                    { label: 'P50', color: '#2dd4bf', current: `${latest.p50}ms` },
                    { label: 'P95', color: '#22d3ee', current: `${latest.p95}ms` },
                    { label: 'P99', color: '#f59e0b', current: `${latest.p99}ms` },
                  ]}
                />

                <SvgLineChart
                  title="Request Traffic & Database Latency"
                  unit=""
                  maxVal={1600}
                  xLabels={xLabels}
                  series={[
                    { label: 'Traffic', color: '#38bdf8', values: data.map((d) => d.rpm) },
                    { label: '2xx', color: '#10b981', values: data.map((d) => d.http2xx) },
                  ]}
                  legend={[
                    { label: 'Total', color: '#38bdf8', current: `${latest.rpm} rpm` },
                    { label: '2xx', color: '#10b981', current: `${latest.http2xx}` },
                    { label: '4xx/5xx', color: '#f59e0b', current: `${latest.http4xx}/${latest.http5xx}` },
                  ]}
                />

                <div className="rounded-2xl p-4 bg-[#080D18]/90 border border-slate-800/90 flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#F5F7FA]">
                      <Database className="w-4 h-4 text-teal-400" aria-hidden="true" />
                      Database Monitoring (RDS Aurora Demo)
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400">Healthy</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="rounded-xl bg-[#0D1524] border border-slate-800 p-3">
                      <p className="text-[10px] font-mono text-slate-400">Active Conn.</p>
                      <p className="text-lg font-bold text-[#F5F7FA] mt-1 tabular-nums">{latest.dbConn}/200</p>
                    </div>
                    <div className="rounded-xl bg-[#0D1524] border border-slate-800 p-3">
                      <p className="text-[10px] font-mono text-slate-400">Pool Usage</p>
                      <p className="text-lg font-bold text-cyan-300 mt-1 tabular-nums">{Math.round((latest.dbConn / 200) * 100)}%</p>
                    </div>
                    <div className="rounded-xl bg-[#0D1524] border border-slate-800 p-3">
                      <p className="text-[10px] font-mono text-slate-400">Query Lat.</p>
                      <p className="text-lg font-bold text-teal-300 mt-1 tabular-nums">{latest.dbLatency} ms</p>
                    </div>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <motion.div
                      animate={{ width: `${(latest.dbConn / 200) * 100}%` }}
                      transition={{ duration: 0.6 }}
                      className="h-full bg-gradient-to-r from-cyan-400 to-teal-400 rounded-full"
                    />
                  </div>
                </div>
              </motion.div>
            )}

            {tab === 'kubernetes' && (
              <motion.div
                key="kubernetes"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                  <div className="rounded-xl p-3.5 bg-[#080D18]/85 border border-slate-800">
                    <p className="font-mono text-[10px] text-slate-400">Cluster</p>
                    <p className="font-bold text-cyan-300 mt-1">production-eks-demo</p>
                  </div>
                  <div className="rounded-xl p-3.5 bg-[#080D18]/85 border border-slate-800">
                    <p className="font-mono text-[10px] text-slate-400">Nodes Ready</p>
                    <p className="font-bold text-emerald-400 mt-1">3 / 3 Ready</p>
                  </div>
                  <div className="rounded-xl p-3.5 bg-[#080D18]/85 border border-slate-800">
                    <p className="font-mono text-[10px] text-slate-400">Pods Running</p>
                    <p className="font-bold text-[#F5F7FA] mt-1">5 Running · 0 Failed</p>
                  </div>
                  <div className="rounded-xl p-3.5 bg-[#080D18]/85 border border-slate-800">
                    <p className="font-mono text-[10px] text-slate-400">HPA Utilization</p>
                    <p className="font-bold text-teal-300 mt-1">46% / 70% target</p>
                  </div>
                </div>

                <div className="rounded-2xl overflow-x-auto border border-slate-800 bg-[#080D18]/90">
                  <table className="w-full text-left font-mono text-xs min-w-[600px]">
                    <thead className="bg-[#0F192B] text-slate-400 border-b border-slate-800">
                      <tr>
                        <th className="px-4 py-3">NAME</th>
                        <th className="px-4 py-3">NAMESPACE</th>
                        <th className="px-4 py-3">STATUS</th>
                        <th className="px-4 py-3">RESTARTS</th>
                        <th className="px-4 py-3">CPU</th>
                        <th className="px-4 py-3">MEMORY</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/70">
                      {DEMO_PODS.map((pod) => (
                        <tr key={pod.name} className="hover:bg-[#111D2E]/60 transition-colors">
                          <td className="px-4 py-2.5 text-sky-200">{pod.name}</td>
                          <td className="px-4 py-2.5 text-slate-400">{pod.namespace}</td>
                          <td className="px-4 py-2.5">
                            <span className="inline-flex items-center gap-1.5 text-emerald-400">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                              {pod.status}
                            </span>
                          </td>
                          <td className="px-4 py-2.5 text-slate-300">{pod.restarts}</td>
                          <td className="px-4 py-2.5 text-cyan-300">{pod.cpu}</td>
                          <td className="px-4 py-2.5 text-teal-300">{pod.memory}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {tab === 'aws' && (
              <motion.div
                key="aws"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {AWS_SERVICES_DEMO.map((svc) => (
                  <div
                    key={svc.name}
                    className="rounded-xl p-4 bg-[#080D18]/90 border border-slate-800 hover:border-cyan-500/35 transition-colors flex items-start gap-3"
                  >
                    <div className="w-9 h-9 rounded-lg bg-cyan-500/12 border border-cyan-500/30 flex items-center justify-center text-cyan-300 shrink-0">
                      <Cloud className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-[#F5F7FA]">{svc.name}</h4>
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                          {svc.status}
                        </span>
                      </div>
                      <p className="text-xs text-[#91A0B8] mt-1">{svc.detail}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            )}

            {tab === 'sre' && (
              <motion.div
                key="sre"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-4"
              >
                <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
                  {[
                    { label: 'SLO Target', value: '99.9%' },
                    { label: 'Availability', value: '99.95%' },
                    { label: 'Error Budget', value: '86% left' },
                    { label: 'Incidents', value: '1 (demo)' },
                    { label: 'MTTR', value: '14 min' },
                    { label: 'MTBF', value: '21 days' },
                  ].map((s) => (
                    <div key={s.label} className="rounded-xl p-3.5 bg-[#080D18]/85 border border-slate-800">
                      <p className="text-[10px] font-mono uppercase text-slate-400">{s.label}</p>
                      <p className="text-lg font-bold gradient-text-cyan-teal mt-1">{s.value}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                  {[
                    { name: 'Traffic', value: `${latest.rpm} req/m`, bar: '72%', tone: 'from-cyan-500 to-cyan-300' },
                    { name: 'Latency', value: `${latest.p95} ms`, bar: '28%', tone: 'from-blue-500 to-sky-300' },
                    { name: 'Errors', value: `${errorRate}%`, bar: '8%', tone: 'from-emerald-500 to-teal-300' },
                    { name: 'Saturation', value: `${latest.cpu}% CPU`, bar: `${latest.cpu}%`, tone: 'from-teal-500 to-cyan-300' },
                  ].map((sig) => (
                    <div key={sig.name} className="rounded-xl px-4 py-3 bg-[#080D18]/85 border border-slate-800">
                      <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                        <span className="text-slate-300 uppercase">{sig.name}</span>
                        <span className="text-cyan-300">{sig.value}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div className={`h-full rounded-full bg-gradient-to-r ${sig.tone}`} style={{ width: sig.bar }} />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {tab === 'alerts' && (
              <motion.div
                key="alerts"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="space-y-3"
              >
                {alerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="rounded-xl p-4 bg-[#080D18]/90 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <Bell
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          alert.severity === 'warning'
                            ? 'text-amber-400'
                            : alert.severity === 'resolved'
                            ? 'text-emerald-400'
                            : 'text-cyan-400'
                        }`}
                        aria-hidden="true"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className="text-sm font-bold text-[#F5F7FA]">{alert.title}</h4>
                          <span className="text-[10px] font-mono text-slate-400">{alert.timestamp}</span>
                        </div>
                        <p className="text-xs text-[#91A0B8] mt-1">{alert.description}</p>
                        <p className="text-[10px] font-mono text-cyan-300/80 mt-1">{alert.component}</p>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {alert.status === 'Active' ? (
                        <button
                          type="button"
                          onClick={() => acknowledgeAlert(alert.id)}
                          className="px-3 py-1.5 rounded-lg text-xs font-mono bg-amber-500/15 text-amber-300 border border-amber-500/35 hover:bg-amber-500/25 transition-colors cursor-pointer"
                        >
                          Acknowledge
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-mono bg-emerald-500/10 text-emerald-300 border border-emerald-500/25">
                          <CheckCircle2 className="w-3 h-3" aria-hidden="true" />
                          {alert.status}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Monitoring Technology Showcase */}
          <div className="mt-6 pt-5 border-t border-slate-800/80">
            <p className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-cyan-400" aria-hidden="true" />
              Observability Stack Roles
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {MONITORING_STACK.map((tool) => (
                <div key={tool.name} className="rounded-xl p-3 bg-[#080D18]/75 border border-slate-800/90">
                  <p className="text-xs font-bold text-cyan-200">{tool.name}</p>
                  <p className="text-[11px] text-[#91A0B8] mt-0.5 leading-snug">{tool.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
