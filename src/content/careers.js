export const careersHero = {
  badge: '2 INTERNSHIP OPENINGS',
  title: 'Build real production systems from day one.',
  body: "Join LAVEXA's senior engineering pods as an intern. We pair early-career builders directly with principal architects on live SaaS, web, and cloud infrastructure systems — no busywork.",
  program: {
    label: 'PROGRAM STRUCTURE',
    title: '3–6 Month Paid Cohort',
    detail: 'Remote or hybrid · Direct senior mentorship · Full-time conversion path',
  },
}

export const internshipRoles = [
  {
    id: 'web-dev',
    code: 'INTERNSHIP 01 // FULL-STACK WEB',
    codeMobile: '01 // FULL-STACK WEB',
    location: 'REMOTE / HYBRID',
    duration: '3–6 Months · Paid',
    durationMobile: '3–6 MO · PAID',
    title: 'Web Development Intern',
    body: 'Work alongside senior product engineers building multi-tenant SaaS interfaces, versioned REST/GraphQL APIs, and responsive enterprise dashboards.',
    bodyMobile:
      'Build multi-tenant SaaS interfaces in React & TypeScript alongside Node.js APIs and PostgreSQL schemas.',
    buildLabel: 'What You Will Build',
    bullets: [
      'Accessible, token-driven UI components in React and TypeScript.',
      'Backend endpoints, PostgreSQL schemas, and automated integration tests.',
    ],
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL'],
    cta: 'Apply for Web Dev',
  },
  {
    id: 'devops',
    code: 'INTERNSHIP 02 // CLOUD & INFRASTRUCTURE',
    codeMobile: '02 // CLOUD & INFRA',
    location: 'REMOTE / HYBRID',
    duration: '3–6 Months · Paid',
    durationMobile: '3–6 MO · PAID',
    title: 'DevOps & Cloud Intern',
    body: 'Learn deterministic infrastructure engineering by maintaining CI/CD pipelines, containerized workloads, and AWS observability stacks.',
    bodyMobile:
      'Maintain CI/CD release gates, Docker containers, Terraform IaC modules, and AWS observability stacks.',
    buildLabel: 'What You Will Build',
    bullets: [
      'Reusable Terraform modules, Docker builds, and CI/CD release gates.',
      'Structured log pipelines, SLO alerting, and zero-downtime deployments.',
    ],
    tags: ['AWS', 'Terraform', 'Docker', 'CI/CD'],
    cta: 'Apply for DevOps',
  },
]

export const mentorshipCards = [
  {
    id: 'reviews',
    icon: 'rate_review',
    title: 'Direct Code Reviews',
    body: 'Every pull request is reviewed by a senior engineer with clear architectural feedback and pairing sessions.',
  },
  {
    id: 'production',
    icon: 'deployed_code',
    title: 'Production Exposure',
    body: 'Ship real features and infrastructure modules into monitored staging and production environments.',
  },
  {
    id: 'full-time',
    icon: 'trending_up',
    title: 'Path to Full-Time',
    body: 'Interns who ship consistently receive priority offers to join our permanent engineering pods.',
  },
]

export const careersForm = {
  marker: '// Apply Now',
  title: 'Submit your internship application.',
  titleMobile: 'Submit your application',
  body: "Share your GitHub or portfolio link and tell us what you've built. Our engineering leads review every application directly.",
  recruitingLabel: 'RECRUITING CONTACT',
  replyNote: 'We reply to every candidate within 3 business days.',
  submitLabel: 'Submit Application',
}

export const openingsSection = {
  marker: '// Open Internship Roles',
  title: 'Current Openings',
}

export const mentorshipSection = {
  marker: '// Mentorship Model',
  title: 'What to expect in a LAVEXA pod.',
}
