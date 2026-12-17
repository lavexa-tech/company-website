export const caseStudiesSection = {
  marker: '// Case Studies',
  title: 'Proven outcomes across every domain we serve.',
  body: 'Six original engineering engagements—one per industry vertical—combining our four core practices. Select any case study to open its full 5-page architecture & implementation dossier.',
}

export const caseStudiesPage = {
  backLabel: 'Back to Home Case Studies',
  eyebrow: '5-Page Engineering Dossier · Original LAVEXA Work',
  problems: {
    marker: 'PAGE 02 / 05 · Problem Statement & Discovery',
    title: 'Legacy Bottlenecks & Risk Assessment',
  },
  architecture: {
    marker: 'PAGE 03 / 05 · Architecture & Design',
    title: '4-Tier System Blueprint & Interface Decisions',
  },
  implementation: {
    marker: 'PAGE 04 / 05 · Engineering Implementation',
    title: 'Core Modules, DevOps Pipeline & Stack',
  },
  outcomes: {
    marker: 'PAGE 05 / 05 · Outcomes & Roadmap',
    title: 'Before vs. After Benchmarks & Phase-2 Evolution',
  },
  ctaLabel: 'Build a Similar System',
  ctaTo: '/start-a-project',
}

export const caseStudyOrder = [
  'fintech',
  'healthcare',
  'logistics',
  'retail',
  'proptech',
  'saas',
]

export const caseStudies = [
  {
    id: 'fintech',
    index: '01',
    tabLabel: '01 · FinTech & Payments',
    tabLabelShort: '01 FinTech',
    domainLabel: 'FinTech & Payments',
    practice: 'Secure-by-Design',
    icon: 'account_balance',
    badge: 'PAGE 01 / 05 · FINTECH & PAYMENTS · SECURE-BY-DESIGN',
    meta: 'TIMELINE: 16 WEEKS · POD: 6 SENIOR ENGINEERS',
    title: 'Real-Time Treasury Clearing & PCI-DSS Ledger Engine',
    overview:
      'A B2B commercial treasury clearing house engaged LAVEXA to replace a brittle overnight batch settlement pipeline with an immutable, real-time double-entry ledger capable of sub-second finality and continuous PCI-DSS Level 1 auditability.',
    services: ['Secure-by-Design Software', 'Application Engineering'],
    objectives: [
      'Eliminate 18-hour T+1 settlement reconciliation windows.',
      'Guarantee cryptographic immutability on every ledger mutation.',
      'Pass external PCI-DSS & SOC 2 audits with zero findings.',
    ],
    kpis: [
      { value: '99.99%', label: 'Settlement Accuracy' },
      { value: '<120ms', label: 'p95 Ledger Write' },
      { value: '0', label: 'Audit Exceptions' },
      { value: '$4.8B', label: 'Annualized Volume' },
    ],
    problems: [
      {
        title: 'Overnight Batch Reconciliation',
        body: 'CSV exports between banking rails and internal SQL tables created 18-hour blind spots where treasury ops could not verify liquidity.',
      },
      {
        title: 'Mutable Balance Rows',
        body: 'Direct UPDATE statements on account balances prevented deterministic replay and forced manual forensic reconstruction during audits.',
      },
      {
        title: 'Fragmented Webhook Retries',
        body: 'Missing idempotency keys caused duplicate payout triggers whenever downstream partner gateways timed out under load.',
      },
    ],
    arch: [
      {
        tier: '01 · INGESTION',
        title: 'Zero-Trust Edge',
        body: 'mTLS termination, HMAC payload verification, and strict idempotency-key deduplication.',
      },
      {
        tier: '02 · CORE ENGINE',
        title: 'Event-Sourced Ledger',
        body: 'Append-only double-entry journal with serializable isolation and HSM cryptographic signing.',
      },
      {
        tier: '03 · SETTLEMENT',
        title: 'Async Rail Router',
        body: 'Dead-lettered outbox workers dispatching ACH, FedNow, and SWIFT confirmations.',
      },
      {
        tier: '04 · OBSERVABILITY',
        title: 'Audit & Telemetry',
        body: 'Real-time OpenTelemetry traces, tamper-evident WORM logs, and anomaly alerts.',
      },
    ],
    ux: 'Designed a high-contrast Treasury Operations Console with tabular-numeral balance ledgers, instant exception drill-downs, and one-click cryptographic proof export for compliance officers.',
    security:
      'Enforced AWS KMS/HSM envelope encryption, isolated VPC private subnets for ledger data, automated dependency SBOM scanning, and role-scoped dual-approval workflows.',
    modules: [
      {
        title: 'Double-Entry Posting Engine',
        body: 'Atomic PostgreSQL transactions enforcing sum(debits) === sum(credits) at the database constraint layer with zero floating-point arithmetic.',
      },
      {
        title: 'Idempotent Outbox Dispatcher',
        body: 'Transactional outbox pattern guaranteeing at-least-once webhook delivery with exponential backoff and deterministic replay.',
      },
      {
        title: 'Terraform Multi-AZ Hardening',
        body: 'Declarative AWS ECS Fargate + Aurora Multi-AZ deployment with automated blue/green canary rollbacks on p95 latency regression.',
      },
      {
        title: 'Automated Chaos & Load Suite',
        body: 'Continuous k6 load tests simulating 5x peak clearing bursts and synthetic network partitions before every production release.',
      },
    ],
    stack: ['Node.js / TypeScript', 'PostgreSQL', 'AWS KMS / HSM', 'Terraform', 'React'],
    benchmarks: [
      {
        metric: 'Reconciliation Latency',
        before: '18 hours (T+1 batch)',
        after: '< 120ms real-time finality',
      },
      {
        metric: 'Manual Audit Prep',
        before: '3 weeks / quarter',
        after: 'Instant cryptographic export',
      },
      {
        metric: 'Duplicate Payout Incidents',
        before: '4–6 / quarter',
        after: '0 (100% idempotent)',
      },
    ],
    card: {
      challenge:
        'Batch end-of-day settlement caused 18-hour reconciliation lags and manual audit exceptions.',
      solution:
        'Double-entry immutable event-sourced ledger with Zero-Trust HSM key signing and instant settlement webhooks.',
      kpis: [
        { value: '99.99%', label: 'Accuracy' },
        { value: '<120ms', label: 'Ledger Write' },
        { value: '0', label: 'Audit Findings' },
      ],
      stack: ['Node.js', 'PostgreSQL', 'AWS'],
    },
  },
  {
    id: 'healthcare',
    index: '02',
    tabLabel: '02 · Healthcare',
    tabLabelShort: '02 Health',
    domainLabel: 'Healthcare',
    practice: 'AI & Automation',
    icon: 'medical_services',
    badge: 'PAGE 01 / 05 · HEALTHCARE & LIFE SCIENCES · AI & AUTOMATION',
    meta: 'TIMELINE: 14 WEEKS · POD: 5 SENIOR ENGINEERS',
    title: 'HIPAA-Compliant HL7/FHIR Diagnostic Triage Pipeline',
    overview:
      'A multi-hospital pathology and diagnostic network partnered with LAVEXA to automate clinical referral intake, de-identify unstructured lab documents, and route priority cases across 38 connected clinics.',
    services: ['AI & Intelligent Automation', 'Secure-by-Design Software'],
    objectives: [
      'Cut manual referral triage turnaround by more than 50%.',
      'Maintain 100% clinician-in-the-loop sign-off on every AI extraction.',
      'Enforce strict HIPAA BAA isolation with zero third-party LLM data retention.',
    ],
    kpis: [
      { value: '54%', label: 'Faster Triage' },
      { value: '100%', label: 'HIPAA Audit Trail' },
      { value: '38', label: 'Clinics Connected' },
      { value: '99.4%', label: 'Extraction Precision' },
    ],
    problems: [
      {
        title: 'Unstructured Fax & PDF Referrals',
        body: 'Over 65% of incoming pathology orders arrived as scanned PDFs requiring manual re-keying into hospital EHRs.',
      },
      {
        title: 'Disconnected EHR Schemas',
        body: 'Legacy HL7 v2 feeds clashed with modern FHIR R4 endpoints across regional clinic acquisitions.',
      },
      {
        title: 'Zero PII Redaction Guardrails',
        body: 'Off-the-shelf AI tools posed unacceptable PHI leakage risks without deterministic pre-processing redaction.',
      },
    ],
    arch: [
      {
        tier: '01 · INGESTION',
        title: 'PHI Redaction Gate',
        body: 'Deterministic NER scrubbing removes patient identifiers before any model inference.',
      },
      {
        tier: '02 · INTELLIGENCE',
        title: 'Grounded Clinical NLP',
        body: 'Private VPC LLM extraction anchored to SNOMED-CT and ICD-10 ontologies with confidence scores.',
      },
      {
        tier: '03 · INTEROP',
        title: 'HL7/FHIR Adapter',
        body: 'Bi-directional FHIR R4 & HL7 v2 message broker with schema validation and dead-letter queues.',
      },
      {
        tier: '04 · GOVERNANCE',
        title: 'Clinician Review Queue',
        body: 'Immutable audit log recording every human-in-the-loop approval and edit.',
      },
    ],
    ux: 'Built a split-pane Triage Workbench showing the original referral document alongside extracted structured fields with color-coded confidence badges and keyboard-first clinician sign-off.',
    security:
      'Deployed inside a HIPAA-eligible AWS VPC with zero external model egress, KMS customer-managed keys, and automated BAA compliance telemetry.',
    modules: [
      {
        title: 'PHI De-Identification Proxy',
        body: 'Sub-50ms Python NER pipeline masking names, MRNs, and DOBs with reversible vault tokens.',
      },
      {
        title: 'Ontology Grounding Engine',
        body: 'Validates every extracted diagnosis against live ICD-10 and LOINC dictionaries before EHR writeback.',
      },
      {
        title: 'FHIR R4 Bidirectional Sync',
        body: 'Handles DiagnosticReport and ServiceRequest resources with automatic retry and conflict resolution.',
      },
      {
        title: 'Clinician Override Telemetry',
        body: 'Captures human corrections to continuously evaluate prompt precision without training on raw PHI.',
      },
    ],
    stack: ['Python', 'Private LLMs', 'HL7 / FHIR R4', 'React', 'AWS SecOps'],
    benchmarks: [
      {
        metric: 'Referral Triage Time',
        before: '24 mins / case',
        after: '11 mins / case (54% faster)',
      },
      {
        metric: 'Manual EHR Re-keying',
        before: '100% manual',
        after: 'Exception-only (< 6%)',
      },
      {
        metric: 'PHI Audit Traceability',
        before: 'Partial logs',
        after: '100% immutable event trail',
      },
    ],
    card: {
      challenge:
        'Lab directors spent hours manually routing unstructured pathology referrals across disconnected EHR systems.',
      solution:
        'Grounded clinical NLP extraction with strict PII redaction, clinician sign-off, and bi-directional HL7/FHIR sync.',
      kpis: [
        { value: '54%', label: 'Faster Triage' },
        { value: '100%', label: 'HIPAA Trail' },
        { value: '38', label: 'Clinics Synced' },
      ],
      stack: ['Python', 'LLMs', 'HL7/FHIR'],
    },
  },
  {
    id: 'logistics',
    index: '03',
    tabLabel: '03 · Logistics',
    tabLabelShort: '03 Logistics',
    domainLabel: 'Logistics',
    practice: 'Cloud & DevOps',
    icon: 'local_shipping',
    badge: 'PAGE 01 / 05 · LOGISTICS & SUPPLY CHAIN · CLOUD & DEVOPS',
    meta: 'TIMELINE: 12 WEEKS · POD: 5 SENIOR ENGINEERS',
    title: 'Cold-Chain Fleet Telemetry & Multi-Region Dispatch Hub',
    overview:
      'A national cold-chain freight carrier engaged LAVEXA to re-architect its single-region IoT ingestion pipeline into an active-active multi-region AWS platform handling 4.2M daily thermal and GPS sensor events.',
    services: ['Cloud & DevOps Infrastructure', 'Application Engineering'],
    objectives: [
      'Eliminate sensor packet loss during peak port and highway congestion.',
      'Deliver real-time temperature excursion alerts within 5 seconds.',
      'Reduce runaway cloud compute costs through deterministic autoscaling.',
    ],
    kpis: [
      { value: '4.2M', label: 'Daily Sensor Events' },
      { value: '99.98%', label: 'Uptime SLA' },
      { value: '31%', label: 'Lower Cloud Spend' },
      { value: '<4.5s', label: 'Alert Latency' },
    ],
    problems: [
      {
        title: 'Single-Region Bottlenecks',
        body: 'All North American fleet gateways terminated in one AWS region, causing cascading timeouts during regional spikes.',
      },
      {
        title: 'Unbuffered Ingestion',
        body: 'Direct HTTP writes to relational tables dropped 8% of telemetry packets when database CPU saturated.',
      },
      {
        title: 'Manual Server Provisioning',
        body: 'Snowflake EC2 instances drifted from staging, making disaster recovery drills unreliable.',
      },
    ],
    arch: [
      {
        tier: '01 · EDGE',
        title: 'Geo-Routed MQTT/HTTP',
        body: 'Route53 latency-based routing into regional API Gateways across us-east and us-west.',
      },
      {
        tier: '02 · STREAM',
        title: 'Kafka Event Buffer',
        body: 'Partitioned MSK topics absorbing 10x burst spikes with zero packet loss.',
      },
      {
        tier: '03 · COMPUTE',
        title: 'EKS Spot + Karpenter',
        body: 'Kubernetes stream processors scaling dynamically on consumer lag metrics.',
      },
      {
        tier: '04 · STORAGE',
        title: 'Timescale & S3 Parquet',
        body: 'Hot 30-day operational queries paired with compressed S3 cold-chain compliance archives.',
      },
    ],
    ux: 'Created a live Fleet Dispatch Map with thermal excursion heatmaps, route-replay timelines, and one-click FDA/FSMA temperature compliance certificates.',
    security:
      'Implemented X.509 mutual-TLS device certificates per truck gateway, automated IAM least-privilege policies via Terraform, and encrypted Kafka brokers.',
    modules: [
      {
        title: 'Terraform Multi-Region IaC',
        body: 'Modular Terraform stacks provisioning identical VPCs, MSK clusters, and EKS nodes across two regions.',
      },
      {
        title: 'Excursion Rule Engine',
        body: 'Stateful Flink/stream workers detecting sustained thermal drift while filtering transient door-open spikes.',
      },
      {
        title: 'Karpenter Cost Optimizer',
        body: 'Right-sizes Spot and Graviton worker nodes in real time, cutting compute spend by 31%.',
      },
      {
        title: 'GitOps CI/CD Pipeline',
        body: 'ArgoCD + GitHub Actions with automated smoke tests and zero-downtime rolling upgrades.',
      },
    ],
    stack: ['AWS', 'Terraform', 'Docker / EKS', 'Kafka', 'CI/CD'],
    benchmarks: [
      {
        metric: 'Telemetry Packet Loss',
        before: '8.2% at peak',
        after: '0.00% (buffered MSK)',
      },
      {
        metric: 'Monthly Cloud Spend',
        before: 'Baseline 100%',
        after: '31% reduction',
      },
      {
        metric: 'Region Failover Time',
        before: '4+ hours manual',
        after: '< 90 seconds automated',
      },
    ],
    card: {
      challenge:
        'Single-region cloud bottlenecks caused GPS and thermal sensor packet drops during peak port congestion.',
      solution:
        'Multi-region AWS ingestion with Terraform IaC, Kafka stream buffering, and automated Kubernetes autoscaling.',
      kpis: [
        { value: '4.2M', label: 'Daily Events' },
        { value: '99.98%', label: 'Uptime SLA' },
        { value: '31%', label: 'Lower Cloud Cost' },
      ],
      stack: ['AWS', 'Terraform', 'Docker'],
    },
  },
  {
    id: 'retail',
    index: '04',
    tabLabel: '04 · Retail & E-commerce',
    tabLabelShort: '04 Retail',
    domainLabel: 'Retail & E-commerce',
    practice: 'Application Eng',
    icon: 'shopping_bag',
    badge: 'PAGE 01 / 05 · RETAIL & E-COMMERCE · APPLICATION ENGINEERING',
    meta: 'TIMELINE: 12 WEEKS · POD: 5 SENIOR ENGINEERS',
    title: 'High-Concurrency Headless ERP Inventory Sync Engine',
    overview:
      'An omnichannel home-goods retailer with 140+ stores and high-volume flash sales partnered with LAVEXA to eliminate overselling and modernize a slow monolithic checkout into a sub-second headless engine.',
    services: ['Application Engineering', 'Cloud & DevOps Infrastructure'],
    objectives: [
      'Eliminate oversell cancellations during 12,000+ req/min flash drops.',
      'Replace 15-minute ERP batch polling with real-time stock reservation.',
      'Bring p95 checkout latency under 400ms globally.',
    ],
    kpis: [
      { value: '12k/m', label: 'Peak Requests' },
      { value: '0%', label: 'Oversell Rate' },
      { value: '380ms', label: 'p95 Checkout' },
      { value: '+19%', label: 'Checkout Conversion' },
    ],
    problems: [
      {
        title: '15-Minute ERP Polling Lag',
        body: 'Storefront stock counts lagged behind warehouse and POS sales, causing thousands of cancelled orders per drop.',
      },
      {
        title: 'Database Row Contention',
        body: 'Popular SKUs locked PostgreSQL rows during checkout, stalling unrelated shoppers.',
      },
      {
        title: 'Coupled Monolith',
        body: 'Frontend promotions required full backend deploys, slowing merchandising velocity.',
      },
    ],
    arch: [
      {
        tier: '01 · STOREFRONT',
        title: 'Headless React Edge',
        body: 'Edge-cached product catalog with optimistic cart state and instant stock badges.',
      },
      {
        tier: '02 · RESERVATION',
        title: 'Redis Lua Edge Lock',
        body: 'Atomic 10-minute inventory holds executed in < 5ms without relational DB locks.',
      },
      {
        tier: '03 · ERP BRIDGE',
        title: 'CDC Event Sync',
        body: 'Debezium change-data-capture streaming warehouse and POS adjustments in real time.',
      },
      {
        tier: '04 · CHECKOUT',
        title: 'Idempotent Payment Core',
        body: 'Multi-PSP failover router handling Stripe and Adyen with zero double-charges.',
      },
    ],
    ux: 'Crafted a frictionless single-page checkout with real-time store-pickup availability, saved payment tokens, and instant stock-hold countdowns.',
    security:
      'Enforced PCI SAQ-A tokenization, rate-limiting bot protection at the CDN edge, and signed webhook verification across all payment providers.',
    modules: [
      {
        title: 'Atomic Redis Stock Locker',
        body: 'Lua-scripted inventory decrements preventing race conditions across concurrent flash-sale carts.',
      },
      {
        title: 'ERP Change-Data-Capture',
        body: 'Streams warehouse pick/pack updates to the storefront within 800ms of barcode scan.',
      },
      {
        title: 'Headless React Storefront',
        body: 'Server-rendered product pages achieving 98 Lighthouse Performance scores on mobile.',
      },
      {
        title: 'Multi-PSP Circuit Breaker',
        body: 'Automatically routes transactions to backup payment gateways if primary PSP latency spikes.',
      },
    ],
    stack: ['React', 'Node.js', 'Redis', 'Docker', 'AWS'],
    benchmarks: [
      {
        metric: 'Flash-Sale Oversell Rate',
        before: '6.4% cancelled',
        after: '0.0% (atomic holds)',
      },
      {
        metric: 'p95 Checkout Latency',
        before: '2.4 seconds',
        after: '380ms',
      },
      {
        metric: 'Inventory Sync Delay',
        before: '15 minutes',
        after: '< 1 second',
      },
    ],
    card: {
      challenge:
        'Flash-sale traffic spikes oversold warehouse stock due to 15-minute legacy ERP polling delays.',
      solution:
        'Event-driven inventory reservation API, Redis edge locking, and sub-second headless storefront checkout.',
      kpis: [
        { value: '12k/m', label: 'Peak Requests' },
        { value: '0%', label: 'Oversell Rate' },
        { value: '380ms', label: 'p95 Checkout' },
      ],
      stack: ['React', 'Node.js', 'AWS'],
    },
  },
  {
    id: 'proptech',
    index: '05',
    tabLabel: '05 · PropTech',
    tabLabelShort: '05 PropTech',
    domainLabel: 'PropTech',
    practice: 'AI & Application Eng',
    icon: 'domain',
    badge: 'PAGE 01 / 05 · PROPTECH & REAL ESTATE · AI & APPLICATION ENG',
    meta: 'TIMELINE: 14 WEEKS · POD: 5 SENIOR ENGINEERS',
    title: 'Commercial Lease Abstraction & Portfolio Risk Portal',
    overview:
      'A commercial REIT managing 1,400+ retail and industrial leases engaged LAVEXA to automate 400-page lease abstraction with page-level citation traceability and geospatial portfolio risk analytics.',
    services: ['AI & Intelligent Automation', 'Application Engineering'],
    objectives: [
      'Reduce legal and asset-manager lease review time by over 75%.',
      'Guarantee 100% source-page citation traceability for every extracted clause.',
      'Surface upcoming renewal cliffs and CAM escalation anomalies across regions.',
    ],
    kpis: [
      { value: '82%', label: 'Less Review Time' },
      { value: '1,400+', label: 'Leases Indexed' },
      { value: '100%', label: 'Citation Traceability' },
      { value: '$2.1M', label: 'Recovered CAM Leakage' },
    ],
    problems: [
      {
        title: '400-Page PDF Bottlenecks',
        body: 'Asset managers spent 6+ hours per lease manually hunting for co-tenancy, CAM cap, and renewal notice clauses.',
      },
      {
        title: 'Unverifiable AI Summaries',
        body: 'Generic summarizers hallucinated rent-escalation formulas without linking back to exact contract pages.',
      },
      {
        title: 'Spreadsheet Silos',
        body: 'Portfolio-wide renewal exposure lived in disconnected Excel workbooks across regional teams.',
      },
    ],
    arch: [
      {
        tier: '01 · INGESTION',
        title: 'OCR & Layout Parser',
        body: 'Preserves tables, amendments, and exhibit hierarchies from multi-decade scanned leases.',
      },
      {
        tier: '02 · EXTRACTION',
        title: 'Cited Clause RAG',
        body: 'Extracts 48 structured commercial fields with bounding-box coordinates on the source PDF.',
      },
      {
        tier: '03 · ANALYTICS',
        title: 'Portfolio Risk Engine',
        body: 'Computes weighted average lease term (WALT) and CAM variance across PostgreSQL/PostGIS.',
      },
      {
        tier: '04 · PORTAL',
        title: 'Geospatial Workbench',
        body: 'Interactive map + PDF side-by-side verifier with automated 180-day renewal alerts.',
      },
    ],
    ux: 'Built a dual-pane Lease Verifier where clicking any extracted rent escalation or CAM cap jumps directly to the highlighted bounding box on the original scanned lease page.',
    security:
      'Isolated tenant document buckets with KMS encryption, strict role-based access per fund, and zero external model training on proprietary lease terms.',
    modules: [
      {
        title: 'Bounding-Box Citation Linker',
        body: 'Maps every LLM-extracted value to exact PDF page and coordinate polygons for instant legal audit.',
      },
      {
        title: 'Amendment Diff Resolver',
        body: 'Automatically reconciles 1st–5th lease amendments to compute the currently active rent schedule.',
      },
      {
        title: 'PostGIS Portfolio Map',
        body: 'Visualizes regional tenant concentration, WALT risk, and upcoming lease expirations.',
      },
      {
        title: 'Automated Renewal Alerts',
        body: 'Dispatches Slack and email digests 180/90/60 days before notice deadlines expire.',
      },
    ],
    stack: ['React', 'Python', 'Generative AI', 'PostgreSQL / PostGIS', 'AWS'],
    benchmarks: [
      {
        metric: 'Lease Abstraction Time',
        before: '6.5 hours / lease',
        after: '1.1 hours / lease (82% faster)',
      },
      {
        metric: 'Citation Verification',
        before: 'Manual page search',
        after: '1-click bounding-box jump',
      },
      {
        metric: 'CAM Billing Leakage',
        before: 'Undetected',
        after: '$2.1M recovered in Year 1',
      },
    ],
    card: {
      challenge:
        'Asset managers manually reviewed 400-page commercial leases to track escalations, CAM charges, and renewal cliffs.',
      solution:
        'Automated clause-extraction pipeline with source-page citations, geospatial portfolio map, and renewal alerts.',
      kpis: [
        { value: '82%', label: 'Less Review' },
        { value: '1,400+', label: 'Leases Indexed' },
        { value: '100%', label: 'Citation Trace' },
      ],
      stack: ['React', 'Python', 'GenAI'],
    },
  },
  {
    id: 'saas',
    index: '06',
    tabLabel: '06 · B2B SaaS',
    tabLabelShort: '06 SaaS',
    domainLabel: 'B2B SaaS',
    practice: 'Secure-by-Design & DevOps',
    icon: 'hub',
    badge: 'PAGE 01 / 05 · B2B SAAS & PLATFORMS · SECURE-BY-DESIGN & DEVOPS',
    meta: 'TIMELINE: 15 WEEKS · POD: 6 SENIOR ENGINEERS',
    title: 'Multi-Tenant Enterprise RBAC & Public Developer API',
    overview:
      'A fast-growing B2B workforce compliance SaaS partnered with LAVEXA to unblock Fortune 500 enterprise deals by implementing row-level tenant isolation, SAML 2.0 / SCIM provisioning, and a versioned developer API.',
    services: [
      'Secure-by-Design Software',
      'Application Engineering',
      'Cloud & DevOps Infrastructure',
    ],
    objectives: [
      'Pass Fortune 500 security reviews and achieve SOC 2 Type II certification.',
      'Deliver SAML 2.0 SSO and automated SCIM directory sync.',
      'Launch a versioned public REST & Webhook API with scoped tenant keys.',
    ],
    kpis: [
      { value: '3.4x', label: 'Enterprise Deal Velocity' },
      { value: 'SOC 2', label: 'Type II Passed' },
      { value: '<45ms', label: 'AuthZ Check' },
      { value: '99.99%', label: 'API Availability' },
    ],
    problems: [
      {
        title: 'Shared-Table Data Risk',
        body: 'Missing database-level tenant enforcement meant application bugs could expose cross-tenant records.',
      },
      {
        title: 'Manual User Onboarding',
        body: 'IT admins had to manually invite and de-provision thousands of employees without Okta/Entra SCIM.',
      },
      {
        title: 'Unversioned Partner Integrations',
        body: 'Breaking payload changes broke customer ERP integrations without deprecation windows.',
      },
    ],
    arch: [
      {
        tier: '01 · IDENTITY',
        title: 'SAML 2.0 & SCIM Hub',
        body: 'Okta, Microsoft Entra, and Google Workspace SSO with automated group-to-role mapping.',
      },
      {
        tier: '02 · POLICY',
        title: 'Fine-Grained RBAC',
        body: 'Sub-45ms policy engine evaluating org, workspace, and resource-level permissions.',
      },
      {
        tier: '03 · DATA',
        title: 'PostgreSQL RLS',
        body: 'Database-enforced Row-Level Security guaranteeing cryptographic tenant isolation on every query.',
      },
      {
        tier: '04 · DEVELOPER',
        title: 'Versioned API Gateway',
        body: 'OpenAPI 3.1 contracts, scoped bearer tokens, rate limiting, and signed webhook delivery.',
      },
    ],
    ux: 'Designed a clean Enterprise Admin Console with self-serve SAML metadata upload, live SCIM sync logs, and an interactive API key & webhook testing playground.',
    security:
      'Implemented PostgreSQL RLS, short-lived JWTs with rotating refresh tokens, automated OWASP ZAP & Snyk gates in CI/CD, and SOC 2 evidence collection.',
    modules: [
      {
        title: 'PostgreSQL Row-Level Security',
        body: 'Enforces tenant_id isolation at the storage engine layer regardless of ORM query path.',
      },
      {
        title: 'SCIM 2.0 Provisioning Engine',
        body: 'Syncs user lifecycle events and department role changes from Okta/Entra in seconds.',
      },
      {
        title: 'Scoped Developer API',
        body: 'Date-versioned REST endpoints with idempotency keys, OpenAPI docs, and per-tenant rate quotas.',
      },
      {
        title: 'SOC 2 Automated Evidence',
        body: 'CI/CD pipeline continuously exports PR approvals, vulnerability scans, and access logs.',
      },
    ],
    stack: ['TypeScript', 'React', 'PostgreSQL RLS', 'Zero Trust', 'CI/CD'],
    benchmarks: [
      {
        metric: 'Security Review Cycle',
        before: '11 weeks average',
        after: '3 weeks (3.4x faster)',
      },
      {
        metric: 'AuthZ Evaluation',
        before: '190ms',
        after: '< 45ms',
      },
      {
        metric: 'Enterprise Win Rate',
        before: 'Baseline',
        after: '+42% enterprise close rate',
      },
    ],
    card: {
      challenge:
        'Enterprise buyers blocked deals over missing SAML SSO, tenant data isolation, and unversioned partner webhooks.',
      solution:
        'Row-level tenant isolation, SAML 2.0 / SCIM provisioning, scoped API keys, and SOC 2 automated compliance gates.',
      kpis: [
        { value: '3.4x', label: 'Deal Velocity' },
        { value: 'SOC 2', label: 'Type II Passed' },
        { value: '<45ms', label: 'Auth Check' },
      ],
      stack: ['TypeScript', 'Zero Trust', 'CI/CD'],
    },
  },
]

export const caseStudyById = Object.fromEntries(caseStudies.map((study) => [study.id, study]))

export function resolveCaseStudyId(hash) {
  const id = (hash || '').replace(/^#/, '').toLowerCase()
  return caseStudyById[id] ? id : caseStudyOrder[0]
}
