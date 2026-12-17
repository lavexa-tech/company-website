export const services = [
  {
    id: 'application',
    code: 'SERVICE 01 // FULL-STACK',
    title: 'Application Engineering',
    icon: 'code_blocks',
    body: 'Designing and shipping scalable SaaS platforms, enterprise portals, custom dashboards, and cross-platform native iOS/Android apps built for performance and future growth.',
    tags: ['SaaS', 'React', 'Node.js', 'iOS/Android'],
    capabilities: [
      {
        title: 'Multi-Tenant SaaS',
        body: 'Tenant isolation, billing metering, and role-based access control.',
      },
      {
        title: 'Enterprise Portals',
        body: 'High-density operational dashboards and internal workflow tools.',
      },
      {
        title: 'API & Microservices',
        body: 'Versioned REST and GraphQL contracts with strict schema validation.',
      },
      {
        title: 'Mobile Applications',
        body: 'Offline-capable iOS and Android apps with native telemetry.',
      },
    ],
  },
  {
    id: 'ai',
    code: 'SERVICE 02 // INTELLIGENCE',
    title: 'AI & Intelligent Automation',
    icon: 'smart_toy',
    body: 'Moving teams beyond basic scripting into production-ready Generative AI, natural language interfaces, workflow automation, and predictive data analysis engines.',
    tags: ['Generative AI', 'LLMs', 'Automation', 'Python'],
    capabilities: [
      {
        title: 'RAG & Knowledge Systems',
        body: 'Grounded retrieval pipelines with source citations and access guardrails.',
      },
      {
        title: 'Agentic Workflows',
        body: 'Deterministic tool-calling pipelines with human-in-the-loop approvals.',
      },
      {
        title: 'Evaluation & Guardrails',
        body: 'Automated regression suites, PII redaction, and output schema checks.',
      },
      {
        title: 'Predictive Analytics',
        body: 'Forecasting models and anomaly detection wired into live ops.',
      },
    ],
  },
  {
    id: 'cloud',
    code: 'SERVICE 03 // INFRASTRUCTURE',
    title: 'Cloud & DevOps Infrastructure',
    icon: 'cloud_done',
    body: 'High-availability AWS architecture planning and execution: deterministic Infrastructure as Code, containerization, CI/CD automation, and deep observability to eliminate downtime.',
    tags: ['AWS', 'Terraform', 'Docker', 'CI/CD'],
    capabilities: [
      {
        title: 'Infrastructure as Code',
        body: 'Reproducible Terraform modules for multi-region cloud topologies.',
      },
      {
        title: 'Kubernetes & Containers',
        body: 'Zero-downtime blue/green deployments and autoscaling clusters.',
      },
      {
        title: 'CI/CD Pipelines',
        body: 'Automated test gates, artifact signing, and instant rollbacks.',
      },
      {
        title: 'Observability & SRE',
        body: 'Distributed tracing, SLO alerting, and structured log aggregation.',
      },
    ],
  },
  {
    id: 'security',
    code: 'SERVICE 04 // SECURITY',
    title: 'Secure-by-Design Software',
    icon: 'shield_lock',
    body: 'Security is built into our initialization logic, not bolted on at the end: deep code reviews, vulnerability lifecycle management, penetration mapping, and cloud environment hardening.',
    tags: ['Zero Trust', 'SecOps', 'Pen-Testing', 'Compliance'],
    formLabel: 'Secure-by-Design Audit',
    capabilities: [
      {
        title: 'Threat Modeling',
        body: 'Architecture-level attack surface mapping before sprint one.',
      },
      {
        title: 'Identity & Zero Trust',
        body: 'SSO/SAML, least-privilege IAM, and encrypted service meshes.',
      },
      {
        title: 'Compliance Readiness',
        body: 'SOC 2, HIPAA, and ISO 27001 technical controls and audit trails.',
      },
      {
        title: 'Continuous Hardening',
        body: 'SAST/DAST scanning, dependency auditing, and penetration testing.',
      },
    ],
  },
]

export const engineeringTracks = services.map((service) => ({
  id: service.id,
  label: service.formLabel || service.title,
}))
