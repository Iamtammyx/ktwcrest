/**
 * Site content for KTW Crest.
 * Copy is lifted from the original "KTW Crest Home (standalone)" reference build
 * so the redesign stays faithful to the brand's voice.
 */

export const site = {
  name: "KTW Crest",
  tagline: "Strategy-led technology. Built to perform.",
  intro:
    "KTW Crest designs and delivers CRMs, dashboards, commerce platforms and custom applications that turn complex business needs into working software.",
  email: "info@ktwcrest.com",
  phone: "082 833 6256",
  phoneTel: "+27828336256",
  whatsapp: "27828336256", // wa.me / click-to-chat format (SA, no +)
  address: "Sandridge, Midrand, 1682",
  founded: "2016",
  location: "Johannesburg, South Africa",
  cipc: "2016/381741/07", // CIPC company registration number
  csd: "MAAA*********", // Central Supplier Database reg (masked, as displayed)
  markets: "Africa & international",
  primaryNav: [
    { label: "Services", href: "/services" },
    { label: "Approach", href: "/process" },
    { label: "Work", href: "/work" },
    { label: "Insights", href: "/insights" },
  ],
  secondaryNav: [
    { label: "Careers", href: "/careers" },
    { label: "FAQs", href: "/faqs" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

/** Verified company facts (company profile). */
export const heroFacts = [
  { label: "Established", value: "2016" },
  { label: "Head office", value: "Johannesburg" },
  { label: "Markets", value: "Africa & international" },
  { label: "Delivery", value: "One team, nine service lines" },
];

/** The nine service lines, grouped for navigation and the home page. */
export const serviceGroups = [
  {
    id: "advise",
    number: "01",
    title: "Strategy & delivery leadership",
    body: "Set the direction, design for adoption and keep delivery accountable from kickoff to handover.",
    slugs: ["digital-strategy", "product-design", "programme-delivery"],
  },
  {
    id: "build",
    number: "02",
    title: "Platforms & applications",
    body: "Configure and build the systems your teams rely on every day.",
    slugs: ["crm", "ecommerce", "custom-applications"],
  },
  {
    id: "connect",
    number: "03",
    title: "Data, integration & operations",
    body: "Connect systems, make reporting dependable and keep day-to-day operations supplied.",
    slugs: ["dashboards-bi", "integration-automation", "administration-ict-supply"],
  },
] as const;

/** Why clients choose KTW Crest (company profile). */
export const whyUs = [
  {
    title: "Multidisciplinary practitioners",
    body: "One team across strategy, data, design and delivery — not a hand-off between silos.",
  },
  {
    title: "Senior experience",
    body: "Practitioners bringing senior experience from large-scale transformation programmes.",
  },
  {
    title: "Named outputs",
    body: "Each step has named outputs, so you always know exactly what you are approving.",
  },
  {
    title: "End-to-end capability",
    body: "From strategy through implementation and support, under one team.",
  },
  {
    title: "Client-centred",
    body: "Scope, price and delivery dates agreed together before anything is built.",
  },
  {
    title: "Long-term partnership",
    body: "Support and adoption review continue after launch, not just at handover.",
  },
];

/** Capabilities at a glance (company profile). */
export const capabilities = [
  { area: "Strategy", delivers: "Business & digital transformation strategies" },
  { area: "Technology", delivers: "Platforms, applications & systems" },
  { area: "Data", delivers: "Reporting, analytics & dashboards" },
  { area: "Integration", delivers: "Connected systems & automated workflows" },
  { area: "Delivery", delivers: "Programme & project management" },
  { area: "Support", delivers: "Maintenance & continuous improvement" },
];

export type Problem = {
  title: string;
  body: string;
  response: string;
  serviceSlug: string;
  serviceLabel: string;
};

export const problems: Problem[] = [
  {
    title: "One view of the customer",
    body: "Customer information is scattered across spreadsheets, inboxes and two systems that disagree.",
    response:
      "We map the real process first, then design a CRM and integration approach with one owner per data field.",
    serviceSlug: "crm",
    serviceLabel: "CRM strategy & integration",
  },
  {
    title: "See the numbers clearly",
    body: "Reports take days to assemble and still get challenged in the meeting.",
    response:
      "We agree metric definitions with the people who use them, then build reporting on a model that can be audited.",
    serviceSlug: "dashboards-bi",
    serviceLabel: "Dashboards & BI",
  },
  {
    title: "Commerce that runs itself",
    body: "The online store works, but fulfilment and finance are held together by manual steps.",
    response:
      "We digitise the operational path from order to reconciliation and automate the handovers that break.",
    serviceSlug: "ecommerce",
    serviceLabel: "Commerce & automation",
  },
  {
    title: "Rescuing an existing build",
    body: "A previous build was delivered, but nobody can safely change it.",
    response:
      "We assess the system, document what exists, and propose a staged path to something maintainable.",
    serviceSlug: "custom-applications",
    serviceLabel: "Custom application rescue",
  },
];

export type ProcessStep = {
  number: string;
  name: string;
  body: string;
  output: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    name: "Discover",
    body: "Stakeholder interviews, current-state review and a written problem statement.",
    output: "Written problem statement",
  },
  {
    number: "02",
    name: "Define",
    body: "Scope, success measures, architecture options and a delivery plan you approve.",
    output: "Approved scope and delivery plan",
  },
  {
    number: "03",
    name: "Design",
    body: "Process, data and interface design, validated with the people who will use it.",
    output: "Validated process, data and interface designs",
  },
  {
    number: "04",
    name: "Deliver",
    body: "Build in increments with QA, documentation and a rehearsed launch.",
    output: "Tested, documented release",
  },
  {
    number: "05",
    name: "Improve",
    body: "Post-launch support, adoption review and a backlog for the next increment.",
    output: "Adoption review and next-increment backlog",
  },
];

/** Engagement models (from the FAQ answers on engagements and support). */
export const engagementModels = [
  {
    title: "Fixed-scope milestones",
    body: "Defined deliverables against agreed milestones, with scope, price and delivery dates confirmed before work starts.",
  },
  {
    title: "Discovery sprints",
    body: "A focused consulting sprint to understand the problem and shape the right solution before you commit to a build.",
  },
  {
    title: "Advisory retainers",
    body: "Ongoing technology advice as your plans, priorities and systems evolve.",
  },
  {
    title: "Post-launch support",
    body: "Monitoring, optimisation sprints and continuous enhancement once a system is live, tailored to operational needs.",
  },
];

export const expertise = {
  heading: "Adaptable expertise, not narrow specialisation",
  body: "Our methods transfer across contexts. We will tell you plainly where we have direct experience and where we would be applying proven practice to something new.",
  sectors: [
    "Financial services",
    "Public sector & NGOs",
    "Retail & commerce",
    "Health & care",
    "Professional services",
    "Education",
  ],
  disclaimer: "Areas of experience do not imply a partnership, certification or endorsement.",
};

export const contact = {
  heading: "Tell us what needs to work better",
  body: "A senior consultant reads every enquiry. We will confirm scope, price and delivery dates together — and reply within two working days.",
  note: "Sending opens your own email app with the enquiry ready to go — nothing is stored on this website.",
};

/* ------------------------------------------------------------------ */
/* Services page — the core service lines, in depth                    */
/* ------------------------------------------------------------------ */

export type ServiceDiscipline = {
  slug: string;
  tag: string;
  title: string;
  summary: string;
  approach: string;
  capabilities: string[];
  deliverables: string[];
  tech: string[];
};

export const serviceDisciplines: ServiceDiscipline[] = [
  {
    slug: "crm",
    tag: "Customer Relationship Management",
    title: "CRM Solutions",
    summary:
      "End-to-end strategy, implementation, configuration, integration, and optimisation for complex relationship architectures.",
    approach:
      "We evaluate existing sales and service operations, define clean data structures, and deploy configured pipelines backed by thorough staff onboarding.",
    capabilities: [
      "CRM Architecture & Platform Selection",
      "Data Migration & Cleansing Strategies",
      "Custom Pipeline & Sales Stage Automation",
      "Omnichannel Service & Ticketing Workflows",
      "ERP & Billing System Integrations",
    ],
    deliverables: [
      "Validated CRM Data Model & Blueprint",
      "Configured Enterprise CRM Environment",
      "Automated Workflow Triggers & Escalations",
      "User Role & Security Mapping Document",
      "Team Enablement & Playbook Documentation",
    ],
    tech: ["Salesforce", "HubSpot", "Microsoft Dynamics 365", "Custom Webhooks & REST APIs"],
  },
  {
    slug: "dashboards-bi",
    tag: "Data & Analytics Architecture",
    title: "Dashboards & Business Intelligence",
    summary:
      "Turning scattered metrics into clear data visualisations, decision-support tools, and executive reporting models.",
    approach:
      "Starting with core business questions, we design efficient data pipelines and crisp dashboards that give leaders single-source-of-truth clarity.",
    capabilities: [
      "Data Warehouse & ETL Pipeline Architecture",
      "Executive Dashboard & KPI Visualization",
      "Operational Reporting & Automated Alerts",
      "Embedded Analytics for Portals & Apps",
      "Data Governance & Access Control Frameworks",
    ],
    deliverables: [
      "Unified Data Warehouse / Mart Scheme",
      "Interactive Power BI / Tableau / Custom Dashboards",
      "Data Dictionary & Metric Standards Documentation",
      "Automated ETL / ELT Ingestion Pipelines",
    ],
    tech: ["Power BI", "Looker", "Tableau", "Snowflake", "PostgreSQL / BigQuery"],
  },
  {
    slug: "ecommerce",
    tag: "Digital Commerce Platforms",
    title: "eCommerce Solutions",
    summary:
      "Scalable storefronts, payment gateway integrations, order management workflows, and high-performance digital commerce.",
    approach:
      "We engineer conversion-optimised checkout flows, robust inventory synchronization, and resilient payment rails tailored to regional & global buyers.",
    capabilities: [
      "B2B & B2C Storefront Architecture",
      "Payment Gateway & Local Payment Methods Integration",
      "Custom Product Configuration & Pricing Rules",
      "ERP & Warehouse Inventory Synchronization",
      "Headless Commerce & Frontend Optimization",
    ],
    deliverables: [
      "Production-Ready Headless / Modular Storefront",
      "Integrated Payment & Checkout Service Layer",
      "Inventory & Fulfillment Sync Automated Workflows",
      "Performance Audit & Mobile Speed Optimization Report",
    ],
    tech: ["Shopify Plus", "WooCommerce", "Custom Headless Frameworks", "Stripe", "Local Payment Processors"],
  },
  {
    slug: "custom-applications",
    tag: "Software Engineering",
    title: "Custom Applications",
    summary:
      "Custom web platforms, mobile applications, internal portals, and line-of-business systems tailored to operational workflows.",
    approach:
      "We combine strict engineering discipline with user-centered design to craft maintainable, cloud-native applications that solve specific bottlenecks.",
    capabilities: [
      "Full-Stack Web & Mobile App Development",
      "Cross-Platform Mobile (Flutter / React Native)",
      "Enterprise Line-of-Business Systems",
      "Custom Client & Partner Self-Service Portals",
      "Cloud-Native Microservices & Modernization",
    ],
    deliverables: [
      "Responsive Cloud Web & Mobile Platform",
      "Clean Modular Codebase & Architectural Documentation",
      "Comprehensive Automated Test Suite",
      "DevOps CI/CD Deployment Pipeline Configuration",
    ],
    tech: ["Flutter", "Dart", "Node.js / Python", "REST & GraphQL APIs", "AWS / Google Cloud / Azure"],
  },
  {
    slug: "integration-automation",
    tag: "Systems & Process Digitisation",
    title: "Integration & Automation",
    summary:
      "Connecting isolated enterprise applications, designing robust APIs, and automating manual business workflows.",
    approach:
      "We map data pathways across legacy and modern tools, build resilient middleware connectors, and automate repetitive operational steps.",
    capabilities: [
      "API Design, Development & Management",
      "Enterprise Application Integration (EAI)",
      "Robotic Process Automation (RPA) & Event Triggers",
      "Webhook Architecture & Real-Time Sync",
      "Legacy System API Wrapper Modernization",
    ],
    deliverables: [
      "Scalable API Gateway & Microservices Infrastructure",
      "Automated Data Integration Workflows & Monitor Logs",
      "Comprehensive OpenAPI / Swagger Documentation",
      "Error Alerting & Fallback Recovery Protocols",
    ],
    tech: ["REST / GraphQL APIs", "Zapier / Make / n8n", "Node.js Middleware", "Kafka / RabbitMQ"],
  },
  {
    slug: "digital-strategy",
    tag: "Transformation Leadership",
    title: "Digital Strategy & Advisory",
    summary:
      "Product discovery, technology roadmap creation, architecture evaluation, and strategic alignment for digital initiatives.",
    approach:
      "We partner directly with executive leadership to evaluate technical feasibility, define practical roadmaps, and safeguard IT investments.",
    capabilities: [
      "Technology Capability & Maturity Assessment",
      "Multi-Year Digital Transformation Roadmaps",
      "Vendor Evaluation & RFP Management",
      "Solution & System Architecture Blueprinting",
      "Digital Operating Model & Governance Design",
    ],
    deliverables: [
      "Prioritised Technology Roadmap & Business Case",
      "System Architecture Blueprint & Data Standards",
      "Vendor Assessment Matrix & Technical Recommendations",
      "Executive Alignment Workshop Summaries",
    ],
    tech: ["Enterprise Architecture", "Cloud Governance", "Risk & Compliance Frameworks", "TOGAF / Agile"],
  },
  {
    slug: "product-design",
    tag: "UX / UI Architecture",
    title: "Product Design & Experience",
    summary:
      "User research, information architecture, visual design systems, and rapid prototyping that drive adoption.",
    approach:
      "We craft clean, accessible, and intuitive user interfaces that reduce training overhead and turn complex tools into clear user journeys.",
    capabilities: [
      "User Research, Persona Mapping & Journey Mapping",
      "Wireframing & Interactive Prototype Design",
      "Enterprise Design Systems & UI Pattern Libraries",
      "Usability Testing & Accessibility Audits (WCAG 2.2 AA)",
      "Conversion Rate Optimization (CRO) & Interface Polish",
    ],
    deliverables: [
      "High-Fidelity Interactive Figma Prototypes",
      "Reusable Component Design System & Design Tokens",
      "User Testing Insights & Usability Audit Report",
      "UX Copywriting & Design Standard Guidelines",
    ],
    tech: ["Figma", "Design Tokens", "Design Systems", "WCAG 2.2 AA", "User Testing Frameworks"],
  },
  {
    slug: "programme-delivery",
    tag: "Delivery Governance",
    title: "Programme & Project Delivery",
    summary:
      "Rigorous project management, quality assurance, launch execution, and continuous delivery governance.",
    approach:
      "We apply senior consulting discipline to maintain momentum, enforce quality gates, and deliver technology initiatives on schedule and scope.",
    capabilities: [
      "Agile / Hybrid Programme & Project Management",
      "Quality Assurance, Automation & Testing Strategy",
      "Vendor Management & Multi-Party Delivery Coordination",
      "Risk Mitigation, Dependency Tracking & Governance",
      "Launch Execution, Change Management & Post-Launch Ops",
    ],
    deliverables: [
      "Project Charter, WBS & Sprint Backlog",
      "Transparent Weekly Executive Progress Dashboards",
      "Comprehensive Test Suite & Quality Assurance Reports",
      "Go-Live Readiness Checklist & Release Plan",
    ],
    tech: ["Jira / Azure DevOps", "Agile / Scrum / Kanban", "Automated QA Tools", "Risk & RAID Logs"],
  },
  {
    slug: "administration-ict-supply",
    tag: "Business Support & Supply",
    title: "General Administration, ICT Supply & Facility Support",
    summary:
      "Comprehensive administrative support and supply services for public and corporate entities.",
    approach:
      "We act as a single accountable partner for the administrative, supply and facility functions that keep operations running — sourcing, staffing and managing them to agreed service levels.",
    capabilities: [
      "Clerical & General Administrative Support",
      "High-Volume Data Entry & Data Capture",
      "ICT Equipment Supply — Laptops, Desktops & Peripherals",
      "Corporate Stationery Supply",
      "Cleaning & Hygiene Consumables",
      "Website Hosting & Domain Management",
    ],
    deliverables: [
      "Managed Clerical & Data-Capture Support",
      "Supplied & Configured ICT Hardware",
      "Scheduled Stationery & Consumables Fulfilment",
      "Hosted, Monitored Websites with Uptime Reporting",
    ],
    tech: ["Public & Corporate Procurement", "ICT Hardware", "Data Capture", "Managed Web Hosting"],
  },
];

/* ------------------------------------------------------------------ */
/* Work page — case studies                                            */
/* ------------------------------------------------------------------ */

export type EngagementExample = {
  sector: string;
  title: string;
  situation: string;
  approach: string;
  success: string;
  services: string[];
};

/**
 * Illustrative engagement scenarios based on common engagement types.
 * Not client case studies — named case studies will be published only with
 * client permission.
 */
export const engagementExamples: EngagementExample[] = [
  {
    sector: "Financial & professional services",
    title: "Modernising B2B relationship management",
    situation:
      "Customer information held in regional spreadsheets leads to duplicate client contact and unreliable quarterly pipeline estimates.",
    approach:
      "Architect and configure an integrated CRM environment with automated deal routing and a single view of each client.",
    success:
      "Coordinated account management across regional offices, and sales reporting the leadership team can depend on.",
    services: ["CRM strategy", "Data integration", "Process digitisation"],
  },
  {
    sector: "Logistics & supply chain",
    title: "Executive decision-support dashboards",
    situation:
      "Weekly reporting is assembled by hand from spreadsheets, taking many hours and offering little real-time visibility of operational bottlenecks.",
    approach:
      "Engineer an automated data pipeline and an interactive dashboard suite with threshold alerts.",
    success:
      "No more manual weekly report builds, and leadership sees operational performance as it happens.",
    services: ["Dashboards & BI", "Data architecture", "ETL pipelines"],
  },
  {
    sector: "Technology & legal services",
    title: "Secure partner self-service and document exchange",
    situation:
      "Sensitive compliance documents are exchanged as email attachments, creating security risk and slowing partner approvals.",
    approach:
      "Develop a cloud application with role-based document permissions, audit trails and automated notifications.",
    success:
      "Faster partner onboarding, with access controls enforced and every exchange auditable.",
    services: ["Custom applications", "UX/UI design", "Security"],
  },
];

/* ------------------------------------------------------------------ */
/* Insights page — thought leadership                                  */
/* ------------------------------------------------------------------ */

export type Insight = {
  category: string;
  title: string;
  excerpt: string;
  preview: string;
  chips: string[];
};

export const insights: Insight[] = [
  {
    category: "CRM Solutions",
    title: "Why CRM Projects Fail Without a Data Quality Strategy",
    excerpt:
      "Investing in CRM platforms yields diminished results if underlying customer data remains unformatted and duplicated.",
    preview:
      "A successful CRM rollout is 20% software selection and 80% data structure and process alignment. Before configuring pipeline stages, organisations must establish standardized entity definitions, mandatory field validation, and ongoing governance routines.",
    chips: ["CRM", "Data Quality", "Strategy"],
  },
  {
    category: "Business Intelligence",
    title: "Designing Executive Dashboards That Drive Action",
    excerpt:
      "How to avoid dashboard fatigue by focusing on decision-enabling metrics rather than vanity graphics.",
    preview:
      "Effective business intelligence dashboards do not try to display every available data point on one screen. Instead, they present clear operational hierarchies, contextual benchmarks, and automated indicators that prompt executive action.",
    chips: ["BI", "Analytics", "Leadership"],
  },
  {
    category: "Integration & Automation",
    title: "Architecting Resilient API Integrations for Enterprise Workflows",
    excerpt:
      "Best practices for API middleware, exception handling, and maintaining auditability across connected systems.",
    preview:
      "When connecting core line-of-business systems, point-to-point hardcoded scripts create fragile dependencies. Modern enterprise integration relies on asynchronous message queues, automated retry limits, and centralized health logging.",
    chips: ["Integration", "APIs", "Architecture"],
  },
];

/* ------------------------------------------------------------------ */
/* FAQs page                                                           */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* Careers page                                                        */
/* ------------------------------------------------------------------ */

export const careers = {
  hero: {
    eyebrow: "Careers at KTW Crest",
    title: "Build. Grow. Ship work that performs.",
    body: "We are a senior, multidisciplinary team turning complex business needs into working software. Join us and own real outcomes — from the first workshop to a rehearsed launch and beyond.",
  },
  stages: [
    {
      title: "Early-career practitioners",
      body: "Learn the craft on real engagements with a senior consultant beside you — not a training sandbox. You will own named outputs from your first project.",
    },
    {
      title: "Experienced specialists",
      body: "Go deep in CRM, data, commerce, engineering or design, and broaden into the disciplines next door. We back mastery and range.",
    },
    {
      title: "Senior & lead consultants",
      body: "Shape strategy, architect solutions and mentor the team. Bring executive-grade judgement to programmes that matter.",
    },
  ],
  values: [
    {
      title: "Real ownership",
      body: "You own outcomes end to end, with your name on the outputs you approve and ship.",
    },
    {
      title: "Mentorship from day one",
      body: "Senior practitioners work beside you, not above you. Judgement is taught, not gatekept.",
    },
    {
      title: "Range, not silos",
      body: "One team across strategy, data, design and delivery — grow beyond a single lane.",
    },
    // "Learning, funded" and "Flexible & remote-friendly" were removed in the
    // 2026 redesign: they describe policies that have not been confirmed.
    // Reinstate them here only once they are company policy.
    {
      title: "Work that actually ships",
      body: "We deliver systems people use every day — not decks that gather dust.",
    },
  ],
  note: "We hire for judgement and range across our nine service lines. No roles open right now? Send your CV and a note on the work you want to do — a senior consultant reads every application.",
};

export type Faq = { q: string; a: string };

export const faqs: Faq[] = [
  {
    q: "When was KTW Crest established?",
    a: "KTW Crest was registered in 2016 as a technology consulting company focused on practical strategy, engineering, and digital systems delivery.",
  },
  {
    q: "Where is KTW Crest located?",
    a: "KTW Crest is headquartered in Sandridge, Midrand, in Johannesburg, South Africa. We serve clients across Africa and international jurisdictions.",
  },
  {
    q: "How do you structure project engagements?",
    a: "We offer flexible engagement models tailored to project needs, including fixed-scope milestone deliverables, dedicated consulting discovery sprints, and ongoing technology advisory retainers.",
  },
  {
    q: "Do you provide post-launch support and maintenance?",
    a: "Yes. Following deployment, we provide post-launch monitoring, warranty optimization sprints, and continuous enhancement support tailored to operational requirements.",
  },
  {
    q: "Which technologies and platforms do you work with?",
    a: "Our practitioners work across mainstream CRM, BI, commerce and cloud platforms — Salesforce, HubSpot, Dynamics, Power BI, Tableau, Shopify, AWS, Google Cloud and Azure — as well as custom stacks in Node.js, Python and Flutter. We recommend tools based on fit, not partnerships.",
  },
  {
    q: "How do we get started?",
    a: "Begin with a discovery call. A senior consultant reads every enquiry and will confirm scope, price and delivery dates before any work starts — usually within two working days.",
  },
];

/** Look up a service line by its slug. */
export function getService(slug: string): ServiceDiscipline {
  const service = serviceDisciplines.find((s) => s.slug === slug);
  if (!service) throw new Error(`Unknown service slug: ${slug}`);
  return service;
}
