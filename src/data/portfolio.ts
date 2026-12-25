export interface ImpactMetric {
  id: string;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix: string;
  label: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  icon: string;
  accent: 'cyan' | 'blue' | 'teal';
  featured?: boolean;
  items: {
    name: string;
    note?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  client?: string;
  role: string;
  duration: string;
  location: string;
  current?: boolean;
  summary: string;
  responsibilities: string[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  client?: string;
  category: string;
  summary: string;
  architectureType: 'upi' | 'dr' | 'payvibe' | 'plastk';
  technologies: string[];
  responsibilities: string[];
  challenges: string[];
  results: string[];
  resultNote?: string;
}

export interface FeaturedRepoItem {
  id: string;
  name: string;
  githubUrl: string;
  category: string;
  description: string;
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  period: string;
}

export const PROFILE = {
  name: 'Rahul Kumar',
  shortBrand: 'Rahul.dev',
  initials: 'RK',
  title: 'DevOps Engineer | AWS Cloud | Kubernetes | Terraform | GitOps | DevSecOps',
  heroLabel: 'AWS CLOUD ENGINEERING / DEVOPS / PLATFORM ENGINEERING',
  heroHeadline: 'Building Scalable Infrastructure. Automating Everything.',
  heroDescription:
    "Hi, I'm Rahul Kumar — a DevOps Engineer with 3+ years of experience in AWS Cloud Infrastructure, Kubernetes, Terraform, CI/CD Automation, GitOps and DevSecOps.",
  experienceBadge: '3+ Years',
  location: 'India',
  availability: 'Open to Opportunities',
  currentWork: 'Currently working at Sygitech, supporting SabPaisa payment products.',
  email: 'krahul088176@gmail.com',
  githubUrl: 'https://github.com/RahulSinha9',
  githubUsername: 'RahulSinha9',
  // Social profile links
  linkedinUrl: 'https://www.linkedin.com/in/rahulkumar-cloud/',
  hashnodeUrl: 'https://hashnode.com/@rahulsinha99',
  resumePath: `${import.meta.env.BASE_URL}RahulDevOps.pdf`,
  techHighlights: ['AWS', 'Kubernetes', 'Terraform', 'Docker', 'GitOps', 'CI/CD', 'DevSecOps'],
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitOps', href: '#gitops' },
  { label: 'Contact', href: '#contact' },
] as const;

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'transactions',
    value: 5,
    suffix: 'M+',
    label: 'Daily Transactions',
  },
  {
    id: 'uptime',
    value: 99.99,
    decimals: 2,
    suffix: '%',
    label: 'Uptime SLA',
  },
  {
    id: 'services',
    value: 40,
    suffix: '+',
    label: 'Services Managed',
  },
  {
    id: 'velocity',
    value: 5,
    suffix: 'x',
    label: 'Velocity Increase',
  },
  {
    id: 'cost',
    value: 100,
    prefix: '$',
    suffix: 'K+',
    label: 'Cost Saved',
  },
];

export const ABOUT_HIGHLIGHTS = [
  'AWS infrastructure provisioning',
  'Terraform-based Infrastructure as Code',
  'Kubernetes and ECS/EKS operations',
  'CI/CD pipeline automation',
  'GitOps-based release practices',
  'AWS Disaster Recovery',
  'Cross-region RDS replication',
  'Cloud monitoring and observability',
  'DevSecOps and security automation',
  'Cloud cost optimization',
] as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'cloud',
    title: 'Cloud & Infrastructure',
    shortLabel: 'Cloud & Infra',
    subtitle: 'Scalable AWS architectures, networking & declarative IaC',
    icon: 'cloud',
    accent: 'cyan',
    items: [
      { name: 'AWS' },
      { name: 'EC2' },
      { name: 'VPC' },
      { name: 'IAM' },
      { name: 'S3' },
      { name: 'RDS' },
      { name: 'Aurora' },
      { name: 'ALB' },
      { name: 'Route 53' },
      { name: 'Terraform' },
      { name: 'Ansible' },
      { name: 'Cloudflare' },
    ],
  },
  {
    id: 'containers',
    title: 'Containers & Orchestration',
    shortLabel: 'Containers',
    subtitle: 'Production container workloads, packaging & autoscaling',
    icon: 'containers',
    accent: 'blue',
    items: [
      { name: 'Docker' },
      { name: 'Kubernetes' },
      { name: 'Amazon EKS' },
      { name: 'Amazon ECS' },
      { name: 'AWS Fargate' },
      { name: 'Helm' },
    ],
  },
  {
    id: 'cicd',
    title: 'CI/CD & GitOps',
    shortLabel: 'CI/CD & GitOps',
    subtitle: 'Automated delivery pipelines & Git-driven releases',
    icon: 'git',
    accent: 'teal',
    featured: true,
    items: [
      { name: 'Jenkins' },
      { name: 'GitHub Actions' },
      { name: 'Bitbucket Pipelines' },
      { name: 'Git' },
      { name: 'GitOps' },
      { name: 'Argo CD' },
      { name: 'Pull Request Workflows' },
      { name: 'Jira' },
      { name: 'Automated Deployment' },
    ],
  },
  {
    id: 'monitoring',
    title: 'Monitoring & Observability',
    shortLabel: 'Monitoring',
    subtitle: 'Metrics collection, dashboards & proactive alerting',
    icon: 'activity',
    accent: 'cyan',
    items: [
      { name: 'Prometheus' },
      { name: 'Grafana' },
      { name: 'AWS CloudWatch' },
      { name: 'Nagios' },
      { name: 'CloudWatch Agent' },
    ],
  },
  {
    id: 'devsecops',
    title: 'DevSecOps & Security',
    shortLabel: 'DevSecOps',
    subtitle: 'Shift-left scanning, secrets management & least privilege',
    icon: 'shield',
    accent: 'blue',
    items: [
      { name: 'SonarQube' },
      { name: 'Trivy' },
      { name: 'SBOM' },
      { name: 'OWASP' },
      { name: 'IAM Least Privilege' },
      { name: 'SSL/TLS' },
      { name: 'Container Security' },
      { name: 'AWS KMS' },
      { name: 'AWS Secrets Manager' },
      { name: 'Encryption' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming, Databases & Streaming',
    shortLabel: 'Code & Data',
    subtitle: 'Automation scripting, data stores & event streaming',
    icon: 'code',
    accent: 'teal',
    items: [
      { name: 'Python' },
      { name: 'Shell Scripting' },
      { name: 'HCL' },
      { name: 'YAML' },
      { name: 'MySQL' },
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
      { name: 'Amazon MSK' },
      { name: 'Apache Kafka' },
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'sygitech',
    company: 'Sygitech Solutions',
    client: 'Client: SabPaisa',
    role: 'DevOps Engineer',
    duration: 'April 2025 – Present',
    location: 'Noida, India',
    current: true,
    summary:
      'Leading cloud infrastructure provisioning, Kubernetes/ECS operations, CI/CD automation, disaster recovery, monitoring, and DevSecOps for SabPaisa payment products.',
    responsibilities: [
      'Design and manage AWS infrastructure using Terraform.',
      'Provision scalable cloud resources across environments.',
      'Build and deploy Docker containers to production workloads.',
      'Manage AWS ECS and EKS environments.',
      'Develop Bitbucket CI/CD pipelines with automated deployments and rollback.',
      'Configure Prometheus and Grafana monitoring with AWS CloudWatch integration.',
      'Implement AWS Disaster Recovery infrastructure with cross-region RDS replication.',
      'Implement IAM least-privilege security policies.',
      'Integrate SonarQube, Trivy and SBOM generation into delivery pipelines.',
      'Perform ongoing cloud cost optimization.',
    ],
    tags: ['AWS', 'Terraform', 'EKS', 'ECS', 'Docker', 'Bitbucket Pipelines', 'Prometheus', 'Grafana', 'DevSecOps', 'DR'],
  },
  {
    id: 'laitkor',
    company: 'Laitkor Consultancy Services',
    role: 'DevOps Engineer',
    duration: 'June 2024 – March 2025',
    location: 'Lucknow, India',
    summary:
      'Managed cloud infrastructure, database administration, automated CI/CD workflows, and proactive monitoring across client workloads.',
    responsibilities: [
      'Cloud infrastructure management and provisioning.',
      'Database server administration and maintenance.',
      'CI/CD pipeline implementation and optimization.',
      'Monitoring and alerting setup including Nagios monitoring.',
      'Infrastructure troubleshooting and production support.',
    ],
    tags: ['AWS', 'CI/CD', 'Databases', 'Nagios', 'Monitoring', 'Troubleshooting'],
  },
  {
    id: 'aicte',
    company: 'AICTE',
    role: 'DevOps Intern',
    duration: 'October 2023 – January 2024',
    location: 'India',
    summary:
      'Gained hands-on engineering foundation across cloud infrastructure, automation, containerization, and continuous delivery.',
    responsibilities: [
      'Cloud infrastructure provisioning and management fundamentals.',
      'Automation scripting and workflow improvement.',
      'CI/CD pipeline setup and containerization practices.',
      'Infrastructure as Code (IaC) and monitoring basics.',
    ],
    tags: ['Cloud', 'Automation', 'CI/CD', 'Docker', 'IaC', 'Monitoring'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'upi-gateway',
    number: '01',
    title: 'UPI Payment Gateway Infrastructure',
    client: 'SabPaisa',
    category: 'Payment Infrastructure / AWS Cloud',
    summary:
      'Designed and implemented scalable, resilient AWS cloud infrastructure supporting high-availability payment gateway services.',
    architectureType: 'upi',
    technologies: [
      'AWS',
      'ECS Fargate',
      'EKS',
      'Terraform',
      'Docker',
      'ECR',
      'Bitbucket Pipelines',
      'Grafana',
      'CloudWatch',
      'Aurora RDS',
    ],
    responsibilities: [
      'Provisioned AWS infrastructure using Terraform modules.',
      'Configured VPC, ALB, RDS Aurora, and least-privilege IAM.',
      'Managed ECS Fargate and Amazon EKS workloads.',
      'Implemented automated CI/CD pipelines with Bitbucket Pipelines.',
      'Integrated Docker image builds and Amazon ECR registries.',
      'Configured blue-green deployments with automated rollback.',
      'Created Grafana and CloudWatch observability dashboards.',
      'Hardened infrastructure security across network and compute layers.',
    ],
    challenges: [
      'Maintaining zero-downtime releases for mission-critical payment APIs.',
      'Coordinating secure multi-layer VPC isolation with fast service scaling.',
      'Standardizing repeatable infrastructure deployments across environments.',
    ],
    results: [
      '99.95%+ platform uptime',
      '~40% reduction in deployment time',
    ],
    resultNote: 'Documented CV outcome',
  },
  {
    id: 'aws-dr',
    number: '02',
    title: 'AWS Disaster Recovery Automation',
    category: 'Cloud Reliability / Disaster Recovery',
    summary:
      'Engineered production-aligned disaster recovery infrastructure with cross-region replication, GitOps approval gates, and cost-efficient scheduled automation.',
    architectureType: 'dr',
    technologies: [
      'AWS',
      'Terraform',
      'RDS Cross-Region Replication',
      'ECS',
      'EC2',
      'Bitbucket Pipelines',
    ],
    responsibilities: [
      'Designed production-aligned DR infrastructure in a secondary AWS region.',
      'Provisioned repeatable DR resources using Terraform.',
      'Configured cross-region RDS replication for data resilience.',
      'Created a dedicated DR Git branch for configuration parity.',
      'Implemented Production-to-DR pull request approval workflows.',
      'Automated scheduled infrastructure startup and application deployments.',
      'Implemented scheduled resource shutdown for cloud cost optimization.',
    ],
    challenges: [
      'Keeping DR infrastructure aligned with Production changes without drift.',
      'Balancing rapid recovery readiness with ongoing secondary-region costs.',
    ],
    results: [
      'Version-controlled DR readiness via PR approval gates',
      'Automated scheduled startup, deployment, and shutdown workflows',
    ],
  },
  {
    id: 'payvibe',
    number: '03',
    title: 'PayVibe E-Commerce Platform',
    client: 'Laitkor',
    category: 'Kubernetes / Cloud Native',
    summary:
      'Built a multi-AZ Kubernetes platform on Amazon EKS with autoscaling, containerized microservices, Helm charts, and automated blue-green delivery.',
    architectureType: 'payvibe',
    technologies: [
      'AWS EKS',
      'Terraform',
      'Docker',
      'Helm',
      'Jenkins',
      'GitHub Actions',
      'RDS',
    ],
    responsibilities: [
      'Provisioned multi-AZ AWS infrastructure using Terraform.',
      'Deployed and operated Amazon EKS clusters.',
      'Configured Horizontal Pod Autoscaler (HPA) and Cluster Autoscaler.',
      'Containerized microservices with Docker and packaged via Helm.',
      'Automated CI/CD workflows using Jenkins and GitHub Actions.',
      'Configured blue-green deployments for safer production releases.',
    ],
    challenges: [
      'Handling unpredictable e-commerce traffic spikes without manual intervention.',
      'Reducing release cycle friction across multiple microservices.',
    ],
    results: [
      'Handled 4x traffic surges',
      '~50% faster releases',
    ],
    resultNote: 'Documented CV outcome',
  },
  {
    id: 'plastk',
    number: '04',
    title: 'Plastk.in',
    category: 'Fintech / Full-Stack Deployment',
    summary:
      'Developed, containerized, and deployed a full-stack fintech application with Nginx reverse proxying, Cloudflare CDN, SSL management, and production monitoring.',
    architectureType: 'plastk',
    technologies: [
      'React',
      'Vite',
      'Node.js',
      'Express.js',
      'TypeScript',
      'MySQL',
      'Docker',
      'Nginx',
      'Cloudflare',
    ],
    responsibilities: [
      'Developed frontend and backend application services.',
      'Configured and managed the MySQL database.',
      'Containerized services with Docker for consistent deployments.',
      'Configured Nginx reverse proxy and routing.',
      'Integrated Cloudflare CDN and managed SSL/TLS certificates.',
      'Handled production deployment, monitoring, and troubleshooting.',
    ],
    challenges: [
      'Ensuring secure HTTPS delivery and reliable edge caching for fintech users.',
      'Streamlining full-stack container builds across frontend, API, and DB layers.',
    ],
    results: [
      'Containerized production deployment with Cloudflare edge security & SSL',
      'Streamlined reverse-proxy routing and ongoing monitoring',
    ],
  },
];

export const FEATURED_REPOS: FeaturedRepoItem[] = [
  {
    id: 'ai-k8s-incident-triage',
    name: 'AI Kubernetes Incident Triage',
    githubUrl: 'https://github.com/RahulSinha9/ai-k8s-incident-triage',
    category: 'Kubernetes & AI',
    description:
      'AI-assisted Kubernetes incident analysis that collects pod states, container events, restart information and logs to generate structured troubleshooting recommendations.',
    technologies: ['Python', 'FastAPI', 'Kubernetes', 'Prometheus', 'Docker', 'RBAC', 'GitHub Actions'],
  },
  {
    id: 'aws-multi-account-observability',
    name: 'AWS Multi-Account Observability Platform',
    githubUrl: 'https://github.com/RahulSinha9/AWS-Multi-Account-Observability-Platform',
    category: 'AWS Observability',
    description:
      'Centralized observability architecture for AWS workloads across multiple accounts and regions using OpenTelemetry, Prometheus-compatible metrics, SLOs and Terraform.',
    technologies: ['AWS', 'OpenTelemetry', 'Prometheus', 'FastAPI', 'Kubernetes', 'Helm', 'Terraform', 'Trivy'],
  },
  {
    id: 'aws-incident-auto-remediation',
    name: 'AWS DevOps Incident Auto-Remediation Platform',
    githubUrl: 'https://github.com/RahulSinha9/AWS-DevOps-Incident-Auto-Remediation-Platform',
    category: 'Incident Automation',
    description:
      'Automated AWS incident response platform that correlates CloudWatch, ECS, ALB and RDS telemetry to identify likely root causes and recommend controlled remediation.',
    technologies: ['AWS', 'ECS', 'ALB', 'RDS', 'CloudWatch', 'SSM', 'FastAPI', 'Terraform'],
  },
  {
    id: 'devops-self-healing-infra-agent',
    name: 'DevOps Self-Healing Infrastructure Agent',
    githubUrl: 'https://github.com/RahulSinha9/devops-self-healing-infra-agent',
    category: 'Self-Healing Infrastructure',
    description:
      'Python-based infrastructure monitoring agent that checks website availability, analyzes application and Docker logs, identifies failures and verifies recovery workflows.',
    technologies: ['Python', 'Docker', 'AWS EC2', 'Apache2', 'Gemini', 'Groq', 'PM2'],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'btech',
    degree: 'Bachelor of Technology',
    field: 'Computer Science and Engineering',
    institution: 'IIMT College of Engineering',
    period: '2021 – 2024',
  },
  {
    id: 'diploma',
    degree: 'Diploma Engineering',
    field: 'Electronics and Communication Engineering',
    institution: 'Government Polytechnic Manesar',
    period: '2017 – 2020',
  },
];

export const GITOPS_STEPS = [
  { id: 'dev', label: 'Developer', detail: 'Commits declarative code & manifests', tag: 'Source' },
  { id: 'git', label: 'Git Repository', detail: 'Single source of truth for infra & apps', tag: 'VCS' },
  { id: 'pr', label: 'Pull Request / Review', detail: 'Peer review & approval gates', tag: 'Approval' },
  { id: 'ci', label: 'CI Pipeline', detail: 'Bitbucket Pipelines / GitHub Actions / Jenkins', tag: 'Build' },
  { id: 'scan', label: 'Test & Security Scan', detail: 'Automated tests, SonarQube, Trivy & SBOM', tag: 'DevSecOps' },
  { id: 'docker', label: 'Docker Image Build', detail: 'Immutable, versioned container artifact', tag: 'Package' },
  { id: 'ecr', label: 'Amazon ECR', detail: 'Secure private container registry', tag: 'Registry' },
  { id: 'deploy', label: 'Deployment Workflow', detail: 'Blue-green rollout & rollback automation', tag: 'Release' },
  { id: 'eks', label: 'Kubernetes / EKS', detail: 'Declarative workload orchestration', tag: 'Runtime' },
  { id: 'obs', label: 'Monitoring & Observability', detail: 'Prometheus, Grafana & CloudWatch', tag: 'Verify' },
] as const;

export const DEVSECOPS_STEPS = [
  { id: 'commit', title: 'Git Commit', desc: 'Branch protection & PR policies' },
  { id: 'sonar', title: 'SonarQube', desc: 'Static code analysis & quality gates' },
  { id: 'trivy', title: 'Trivy Image Scan', desc: 'Container CVE vulnerability scanning' },
  { id: 'sbom', title: 'SBOM Generation', desc: 'Software bill of materials tracking' },
  { id: 'owasp', title: 'OWASP Testing', desc: 'Application security checks' },
  { id: 'approve', title: 'Security Approval', desc: 'Human-in-the-loop release gate' },
  { id: 'prod', title: 'Production Deploy', desc: 'Least-privilege encrypted rollout' },
] as const;
