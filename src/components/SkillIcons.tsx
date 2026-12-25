import {
  Activity,
  BarChart3,
  Bell,
  Blocks,
  Box,
  Braces,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  FileCheck2,
  FileCode2,
  FileKey2,
  FileText,
  Flame,
  Gauge,
  GitBranch,
  GitCommitHorizontal,
  GitMerge,
  GitPullRequest,
  Github,
  Globe,
  HardDrive,
  KanbanSquare,
  KeyRound,
  Layers,
  Lock,
  LockKeyhole,
  Network,
  Play,
  Radar,
  Radio,
  Scale,
  ScanSearch,
  Server,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wrench,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

/**
 * Centralized icon mapping for every technology across all Technical Skills categories.
 * Every entry resolves to a crisp Lucide React icon with uniform sizing & stroke weight.
 */
export const technologyIcons: Record<string, LucideIcon> = {
  // Cloud & Infrastructure
  AWS: Cloud,
  EC2: Server,
  VPC: Network,
  IAM: ShieldCheck,
  S3: HardDrive,
  RDS: Database,
  Aurora: Sparkles,
  ALB: Scale,
  'Route 53': Globe,
  Terraform: Blocks,
  Ansible: Wrench,
  Cloudflare: Globe,

  // Containers & Orchestration
  Docker: Container,
  Kubernetes: Layers,
  'Amazon EKS': Layers,
  'Amazon ECS': Box,
  'AWS Fargate': Cpu,
  Helm: FileCode2,

  // CI/CD & GitOps
  Jenkins: Play,
  'GitHub Actions': Github,
  'Bitbucket Pipelines': Workflow,
  Git: GitCommitHorizontal,
  GitOps: GitBranch,
  'Argo CD': GitMerge,
  ArgoCD: GitMerge,
  'Pull Request Workflows': GitPullRequest,
  Jira: KanbanSquare,
  'Automated Deployment': Workflow,

  // Monitoring & Observability
  Prometheus: Flame,
  Grafana: BarChart3,
  'AWS CloudWatch': Activity,
  Nagios: Bell,
  'CloudWatch Agent': Gauge,

  // DevSecOps & Security
  SonarQube: ScanSearch,
  Trivy: ShieldAlert,
  SBOM: FileCheck2,
  OWASP: Shield,
  'IAM Least Privilege': ShieldCheck,
  'SSL/TLS': FileKey2,
  'Container Security': ShieldCheck,
  'AWS KMS': KeyRound,
  'AWS Secrets Manager': LockKeyhole,
  Encryption: Lock,

  // Programming, Databases & Streaming
  Python: Code2,
  'Shell Scripting': Terminal,
  HCL: Braces,
  YAML: FileText,
  MySQL: Database,
  PostgreSQL: Database,
  MongoDB: Database,
  'Amazon MSK': Radio,
  'Apache Kafka': Radio,
  Kafka: Radio,
};

/**
 * Automatic fallback resolver so no technology badge is ever rendered without an icon.
 */
export function getTechnologyIcon(name: string): LucideIcon {
  const exact = technologyIcons[name];
  if (exact) return exact;

  const lower = name.toLowerCase();
  if (lower.includes('aws') || lower.includes('cloud')) return Cloud;
  if (lower.includes('kube') || lower.includes('eks')) return Layers;
  if (lower.includes('docker') || lower.includes('container') || lower.includes('ecs')) return Container;
  if (lower.includes('db') || lower.includes('sql') || lower.includes('mongo') || lower.includes('rds')) return Database;
  if (lower.includes('sec') || lower.includes('iam') || lower.includes('owasp') || lower.includes('ssl')) return ShieldCheck;
  if (lower.includes('git') || lower.includes('argo') || lower.includes('pr')) return GitBranch;
  if (lower.includes('monitor') || lower.includes('watch') || lower.includes('metric')) return Radar;
  if (lower.includes('kafka') || lower.includes('msk') || lower.includes('stream')) return Radio;
  if (lower.includes('script') || lower.includes('shell')) return Terminal;

  return Box;
}
