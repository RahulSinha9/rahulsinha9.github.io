export interface TimePoint {
  time: string;
  cpu: number;
  memory: number;
  p50: number;
  p95: number;
  p99: number;
  rpm: number;
  http2xx: number;
  http4xx: number;
  http5xx: number;
  dbConn: number;
  dbLatency: number;
}

export interface K8sPodRow {
  name: string;
  namespace: string;
  status: 'Running' | 'Pending';
  restarts: number;
  cpu: string;
  memory: string;
}

export interface AlertItem {
  id: string;
  severity: 'warning' | 'info' | 'resolved';
  component: string;
  title: string;
  description: string;
  timestamp: string;
  status: 'Active' | 'Acknowledged' | 'Resolved';
}

export const INITIAL_SERIES: TimePoint[] = [
  { time: '10:00', cpu: 41, memory: 60, p50: 48, p95: 132, p99: 215, rpm: 1080, http2xx: 1072, http4xx: 7, http5xx: 1, dbConn: 58, dbLatency: 8.2 },
  { time: '10:05', cpu: 43, memory: 61, p50: 51, p95: 138, p99: 224, rpm: 1125, http2xx: 1116, http4xx: 8, http5xx: 1, dbConn: 61, dbLatency: 8.6 },
  { time: '10:10', cpu: 48, memory: 62, p50: 55, p95: 149, p99: 242, rpm: 1210, http2xx: 1198, http4xx: 10, http5xx: 2, dbConn: 66, dbLatency: 9.1 },
  { time: '10:15', cpu: 52, memory: 63, p50: 59, p95: 158, p99: 268, rpm: 1310, http2xx: 1296, http4xx: 12, http5xx: 2, dbConn: 72, dbLatency: 10.4 },
  { time: '10:20', cpu: 47, memory: 63, p50: 52, p95: 145, p99: 235, rpm: 1265, http2xx: 1255, http4xx: 9, http5xx: 1, dbConn: 69, dbLatency: 9.5 },
  { time: '10:25', cpu: 44, memory: 62, p50: 49, p95: 139, p99: 220, rpm: 1190, http2xx: 1181, http4xx: 8, http5xx: 1, dbConn: 64, dbLatency: 8.9 },
  { time: '10:30', cpu: 45, memory: 63, p50: 50, p95: 141, p99: 226, rpm: 1215, http2xx: 1206, http4xx: 8, http5xx: 1, dbConn: 66, dbLatency: 9.0 },
  { time: '10:35', cpu: 49, memory: 64, p50: 56, p95: 152, p99: 248, rpm: 1290, http2xx: 1279, http4xx: 10, http5xx: 1, dbConn: 70, dbLatency: 9.8 },
  { time: '10:40', cpu: 46, memory: 63, p50: 52, p95: 142, p99: 229, rpm: 1240, http2xx: 1230, http4xx: 9, http5xx: 1, dbConn: 68, dbLatency: 9.2 },
];

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

export function nextSamplePoint(prev: TimePoint): TimePoint {
  const now = new Date();
  const time = now.toTimeString().slice(0, 5);
  const deltaCpu = (Math.random() - 0.5) * 6;
  const deltaMem = (Math.random() - 0.5) * 1.4;
  const deltaRpm = (Math.random() - 0.5) * 90;

  const cpu = Math.round(clamp(prev.cpu + deltaCpu, 34, 68));
  const memory = Math.round(clamp(prev.memory + deltaMem, 56, 74));
  const rpm = Math.round(clamp(prev.rpm + deltaRpm, 980, 1480));
  const p50 = Math.round(clamp(prev.p50 + (Math.random() - 0.5) * 6, 42, 68));
  const p95 = Math.round(clamp(p50 * 2.6 + (Math.random() - 0.5) * 14, 118, 178));
  const p99 = Math.round(clamp(p95 * 1.55 + (Math.random() - 0.5) * 18, 195, 290));
  const http5xx = Math.random() > 0.78 ? 2 : 1;
  const http4xx = Math.round(clamp(rpm * 0.007, 5, 16));
  const http2xx = rpm - http4xx - http5xx;
  const dbConn = Math.round(clamp(prev.dbConn + (Math.random() - 0.5) * 5, 52, 84));
  const dbLatency = Number(clamp(prev.dbLatency + (Math.random() - 0.5) * 0.9, 6.8, 12.5).toFixed(1));

  return { time, cpu, memory, p50, p95, p99, rpm, http2xx, http4xx, http5xx, dbConn, dbLatency };
}

export const DEMO_PODS: K8sPodRow[] = [
  { name: 'payments-api-7f9d4c', namespace: 'production', status: 'Running', restarts: 0, cpu: '142m', memory: '286Mi' },
  { name: 'checkout-worker-5b2c1a', namespace: 'production', status: 'Running', restarts: 0, cpu: '118m', memory: '240Mi' },
  { name: 'webhook-dispatcher-9c3d', namespace: 'production', status: 'Running', restarts: 1, cpu: '84m', memory: '192Mi' },
  { name: 'prometheus-agent-4x2k', namespace: 'observability', status: 'Running', restarts: 0, cpu: '64m', memory: '178Mi' },
  { name: 'otel-collector-8h1p', namespace: 'observability', status: 'Running', restarts: 0, cpu: '52m', memory: '146Mi' },
];

export const AWS_SERVICES_DEMO = [
  { name: 'EC2 Instances', status: 'Healthy', detail: '6 / 6 running · ap-south-1a/1b' },
  { name: 'ECS Services', status: 'Healthy', detail: '4 / 4 tasks steady' },
  { name: 'ALB Target Health', status: 'Healthy', detail: '12 / 12 targets passing' },
  { name: 'RDS Aurora', status: 'Healthy', detail: '68 / 200 connections · 9.2 ms' },
  { name: 'CloudWatch Alarms', status: 'OK', detail: '0 firing · 14 configured' },
  { name: 'S3 Buckets', status: 'Healthy', detail: 'Lifecycle & encryption active' },
] as const;

export const INITIAL_ALERTS: AlertItem[] = [
  {
    id: 'alt-1',
    severity: 'warning',
    component: 'payments-api / ap-south-1',
    title: 'API latency briefly elevated',
    description: 'P95 response time reached 158 ms (threshold: 150 ms) during simulated traffic peak.',
    timestamp: '10:15 UTC',
    status: 'Active',
  },
  {
    id: 'alt-2',
    severity: 'info',
    component: 'webhook-dispatcher-9c3d',
    title: 'Kubernetes pod restarted',
    description: 'Container exited once due to simulated liveness probe timeout; recovered cleanly.',
    timestamp: '09:42 UTC',
    status: 'Acknowledged',
  },
  {
    id: 'alt-3',
    severity: 'resolved',
    component: 'rds-aurora-primary',
    title: 'Database connections approaching limit',
    description: 'Pool usage returned to 34% after read-traffic balanced across replica.',
    timestamp: '08:20 UTC',
    status: 'Resolved',
  },
];

export const MONITORING_STACK = [
  { name: 'Prometheus', role: 'Time-series metrics scraping, PromQL queries & alert rules.' },
  { name: 'Grafana', role: 'Unified dashboards, SLO visualizations & incident triage views.' },
  { name: 'AWS CloudWatch', role: 'Native AWS metrics, log groups & infrastructure alarms.' },
  { name: 'CloudWatch Agent', role: 'Host-level memory, disk & custom application metrics.' },
  { name: 'Nagios', role: 'Proactive host, port & service availability monitoring.' },
  { name: 'OpenTelemetry', role: 'Vendor-neutral traces, metrics & logs instrumentation.' },
] as const;
