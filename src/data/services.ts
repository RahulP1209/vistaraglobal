export interface ServiceItem {
  slug: string;
  id: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  heroDescription: string;
  iconName: 'code' | 'cloud' | 'database' | 'compass' | 'users';
  capabilities: {
    title: string;
    description: string;
  }[];
  businessChallenges: string[];
  outcomes: {
    metric: string;
    label: string;
  }[];
  engagementModels: {
    name: string;
    description: string;
  }[];
  technologies: string[];
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'software-development',
    id: '01',
    title: 'Software & Application Development',
    shortTitle: 'Software & Applications',
    tagline: 'Resilient, scalable software engineered around business workflows.',
    summary:
      'Custom enterprise applications, platform modernization, API ecosystems, and mission-critical product engineering built for long-term maintainability.',
    heroDescription:
      'We architect, build, and modernize web, mobile, and enterprise software systems that eliminate operational bottlenecks, unify customer experiences, and scale cleanly as your business grows.',
    iconName: 'code',
    capabilities: [
      {
        title: 'Custom Enterprise Platforms',
        description:
          'End-to-end design and engineering of bespoke operational platforms, customer portals, and internal tooling tailored to complex domain workflows.',
      },
      {
        title: 'Legacy Application Modernization',
        description:
          'Incremental re-architecture of monolithic systems into modular, maintainable services without disrupting active business operations.',
      },
      {
        title: 'API & Systems Integration',
        description:
          'Secure, event-driven integration layers connecting ERP, CRM, billing, and partner ecosystems into a unified digital backbone.',
      },
      {
        title: 'Quality Engineering & DevSecOps',
        description:
          'Automated test suites, CI/CD release pipelines, and continuous security verification embedded throughout every sprint.',
      },
    ],
    businessChallenges: [
      'Fragmented legacy systems slowing down operational execution and reporting',
      'High maintenance costs and brittle codebases delaying new product launches',
      'Disconnected customer and partner portals lacking unified authentication or real-time sync',
      'Internal engineering teams stretched across core roadmap delivery and technical debt',
    ],
    outcomes: [
      { metric: '3x', label: 'Faster release cadence through automated CI/CD' },
      { metric: '99.95%', label: 'Target production uptime for core platforms' },
      { metric: '40%', label: 'Reduction in legacy maintenance overhead' },
    ],
    engagementModels: [
      {
        name: 'Dedicated Product Pods',
        description:
          'Cross-functional squads of architects, engineers, QA, and product analysts integrated directly into your delivery roadmap.',
      },
      {
        name: 'Fixed-Scope Delivery',
        description:
          'Milestone-driven execution for clearly defined modernization, integration, or new platform builds.',
      },
      {
        name: 'Co-Engineering Partnership',
        description:
          'Senior engineers embedded alongside your internal technology team to accelerate velocity and transfer architecture standards.',
      },
    ],
    technologies: [
      'TypeScript & React',
      'Node.js & Python',
      '.NET & Java Spring',
      'GraphQL & REST APIs',
      'PostgreSQL & Redis',
      'Automated QA & Playwright',
    ],
    deliverables: [
      'Solution Architecture & Technical Blueprint',
      'Production-Ready Application & Source Code',
      'Automated Test & CI/CD Deployment Pipeline',
      'API Documentation & Operations Runbooks',
    ],
  },
  {
    slug: 'cloud-infrastructure',
    id: '02',
    title: 'Cloud & Infrastructure Solutions',
    shortTitle: 'Cloud & Infrastructure',
    tagline: 'Secure, cost-governed cloud foundations engineered for reliability.',
    summary:
      'Cloud architecture, zero-downtime migrations, Kubernetes orchestration, FinOps optimization, and resilient security posture across AWS, Azure, and GCP.',
    heroDescription:
      'Modern organizations rely on resilient, compliant infrastructure. We help businesses design, migrate, automate, and govern cloud environments that balance agility, security, and predictable spend.',
    iconName: 'cloud',
    capabilities: [
      {
        title: 'Cloud Strategy & Migration',
        description:
          'Workload readiness assessments, landing-zone architecture, and phased migrations from on-premise or legacy hosting to AWS, Azure, or Google Cloud.',
      },
      {
        title: 'Infrastructure as Code & Automation',
        description:
          'Repeatable, auditable infrastructure provisioned via Terraform and GitOps workflows to eliminate configuration drift.',
      },
      {
        title: 'Containerization & Platform Engineering',
        description:
          'Managed Kubernetes clusters, service meshes, and internal developer platforms that standardize deployments across teams.',
      },
      {
        title: 'Cloud Security & FinOps Governance',
        description:
          'Identity-first access controls, compliance guardrails, observability dashboards, and continuous cloud cost optimization.',
      },
    ],
    businessChallenges: [
      'Unpredictable cloud expenditure outpacing usage growth due to unoptimized provisioning',
      'Manual environment setup causing inconsistencies between staging and production',
      'Compliance, data residency, and audit readiness gaps across multi-cloud footprints',
      'Limited internal SRE capacity to manage 24/7 availability and incident response',
    ],
    outcomes: [
      { metric: '28%', label: 'Average cloud infrastructure cost optimization' },
      { metric: '<15m', label: 'Automated environment provisioning time' },
      { metric: 'Zero', label: 'Unplanned downtime during staged migrations' },
    ],
    engagementModels: [
      {
        name: 'Cloud Readiness & Architecture Sprint',
        description:
          'A focused 4-week assessment delivering target architecture, migration sequencing, and TCO projections.',
      },
      {
        name: 'Migration & Modernization Factory',
        description:
          'Structured wave-based execution moving workloads, databases, and network topologies securely to the cloud.',
      },
      {
        name: 'Managed SRE & Platform Operations',
        description:
          'Ongoing reliability engineering, observability tuning, security patching, and FinOps governance.',
      },
    ],
    technologies: [
      'AWS, Microsoft Azure & GCP',
      'Terraform & Pulumi',
      'Kubernetes & Docker',
      'GitHub Actions & ArgoCD',
      'Datadog & OpenTelemetry',
      'Zero-Trust IAM & Vault',
    ],
    deliverables: [
      'Cloud Landing Zone & Network Topology',
      'Terraform Infrastructure Modules',
      'Disaster Recovery & Failover Playbooks',
      'FinOps & Observability Dashboards',
    ],
  },
  {
    slug: 'data-ai-analytics',
    id: '03',
    title: 'Data, AI & Analytics',
    shortTitle: 'Data, AI & Analytics',
    tagline: 'Turning fragmented enterprise data into governed intelligence.',
    summary:
      'Modern data platforms, real-time pipelines, executive BI, and practical enterprise AI workflows built with strict accuracy and governance.',
    heroDescription:
      'AI and analytics only deliver value when built on trustworthy data. We engineer unified data architectures, executive reporting ecosystems, and production-grade AI workflows anchored in measurable ROI.',
    iconName: 'database',
    capabilities: [
      {
        title: 'Modern Data Platforms & Warehousing',
        description:
          'Scalable lakehouse architectures uniting transactional, operational, and third-party datasets into a single governed source of truth.',
      },
      {
        title: 'Data Engineering & ETL/ELT Pipelines',
        description:
          'Automated, lineage-tracked ingestion and transformation pipelines with built-in data quality assertions and SLA monitoring.',
      },
      {
        title: 'Business Intelligence & Decision Analytics',
        description:
          'Role-based executive dashboards and self-service semantic layers giving leadership real-time visibility into margin, demand, and operations.',
      },
      {
        title: 'Applied AI & Intelligent Automation',
        description:
          'Enterprise search, document intelligence, predictive forecasting, and workflow copilots deployed with human-in-the-loop controls and data privacy.',
      },
    ],
    businessChallenges: [
      'Siloed spreadsheets and conflicting departmental metrics delaying executive decisions',
      'Slow batch reporting cycles preventing timely operational interventions',
      'Difficulty moving AI pilots from isolated proofs-of-concept into secure production use',
      'Lack of clear data lineage, governance, and access control across sensitive datasets',
    ],
    outcomes: [
      { metric: '80%', label: 'Reduction in manual report preparation effort' },
      { metric: '100%', label: 'Data lineage coverage across core metrics' },
      { metric: '6–10 wks', label: 'From pilot design to governed production AI workflow' },
    ],
    engagementModels: [
      {
        name: 'Data Strategy & Governance Audit',
        description:
          'Assessment of current data maturity, quality bottlenecks, and high-impact analytics or AI use cases.',
      },
      {
        name: 'Modern Data Stack Implementation',
        description:
          'End-to-end buildout of ingestion pipelines, warehouse modeling, semantic layers, and executive dashboards.',
      },
      {
        name: 'Applied AI Acceleration Pod',
        description:
          'Focused engineering and ML specialists shipping scoped, auditable AI automations integrated into existing tools.',
      },
    ],
    technologies: [
      'Snowflake, BigQuery & Databricks',
      'dbt & Apache Airflow',
      'Python, Spark & Kafka',
      'Power BI, Looker & Tableau',
      'RAG & Enterprise LLM Gateways',
      'Data Governance & Catalogs',
    ],
    deliverables: [
      'Unified Data Model & Warehouse Architecture',
      'Automated ELT Pipelines with Quality Tests',
      'Executive BI Suite & KPI Dictionary',
      'Evaluated AI Service with Privacy Guardrails',
    ],
  },
  {
    slug: 'it-consulting',
    id: '04',
    title: 'IT Consulting & Digital Transformation',
    shortTitle: 'IT Consulting & Strategy',
    tagline: 'Strategic technology clarity aligned to measurable business growth.',
    summary:
      'Enterprise technology roadmaps, architecture advisory, operating-model transformation, and vendor/program governance for executive teams.',
    heroDescription:
      'Technology investments succeed when rooted in clear business strategy. Our senior consultants partner with CIOs, CTOs, and business leaders to chart pragmatic roadmaps, govern complex programs, and modernize operating models.',
    iconName: 'compass',
    capabilities: [
      {
        title: 'Technology Strategy & Roadmapping',
        description:
          'Multi-quarter IT roadmaps aligning architecture modernization, capability buildout, and budget allocation with commercial priorities.',
      },
      {
        title: 'Enterprise Architecture Advisory',
        description:
          'Objective evaluation of build-versus-buy decisions, system consolidation, and technical risk across complex portfolios.',
      },
      {
        title: 'Digital Operating Model Design',
        description:
          'Restructuring delivery workflows, agile governance, and cross-functional team topologies to improve execution predictability.',
      },
      {
        title: 'Program & Transformation Governance',
        description:
          'Hands-on PMO leadership, vendor oversight, and milestone risk management for high-stakes enterprise initiatives.',
      },
    ],
    businessChallenges: [
      'Misalignment between technology spend and measurable business outcomes',
      'Stalled transformation initiatives lacking clear architectural ownership or governance',
      'Post-merger or rapid-growth environments struggling with overlapping systems and vendors',
      'Executive teams needing unbiased, senior-level technical evaluation before major commitments',
    ],
    outcomes: [
      { metric: '12–24 mo', label: 'Actionable, phased transformation roadmaps' },
      { metric: '30%', label: 'Faster program decision cycles via clear governance' },
      { metric: '100%', label: 'Vendor-neutral architectural recommendations' },
    ],
    engagementModels: [
      {
        name: 'Executive Advisory Retainer',
        description:
          'Ongoing strategic counsel for leadership teams navigating architecture, sourcing, and transformation decisions.',
      },
      {
        name: 'Diagnostic & Roadmap Engagement',
        description:
          'Structured 4-to-6-week discovery delivering an executive business case, target architecture, and delivery plan.',
      },
      {
        name: 'Embedded Transformation Lead',
        description:
          'Principal architects and program directors guiding execution across internal teams and external partners.',
      },
    ],
    technologies: [
      'TOGAF & Cloud Architecture Frameworks',
      'Portfolio Rationalization',
      'Agile & Product Operating Models',
      'TCO & Value Realization Modeling',
      'Vendor & RFP Evaluation',
      'Risk & Compliance Governance',
    ],
    deliverables: [
      'Current-State Technology & Capability Audit',
      'Target Enterprise Architecture & Integration Map',
      'Phased Transformation Roadmap & Budget Model',
      'Governance Charter & KPI Framework',
    ],
  },
  {
    slug: 'it-staffing-talent',
    id: '05',
    title: 'IT Staffing & Talent Solutions',
    shortTitle: 'IT Staffing & Talent',
    tagline: 'Specialized technology talent and workforce management built on technical rigor.',
    summary:
      'Contract-to-hire, direct placement, embedded engineering capacity, and strategic workforce management vetted by practicing technologists.',
    heroDescription:
      'Even the strongest technology roadmap stalls without the right people. Vistara Global combines deep technical domain knowledge with precision talent acquisition and workforce management to help organizations scale high-performing engineering, cloud, data, and leadership teams.',
    iconName: 'users',
    capabilities: [
      {
        title: 'Technical Contract & Project Staffing',
        description:
          'Rapid deployment of vetted software engineers, cloud architects, data specialists, QA leads, and product managers for critical initiatives.',
      },
      {
        title: 'Direct Hire & Executive Technology Search',
        description:
          'Targeted sourcing and technical assessment for permanent engineering, cybersecurity, and IT leadership roles.',
      },
      {
        title: 'Workforce & Resource Management',
        description:
          'Structured capacity planning, onboarding orchestration, compliance administration, and performance continuity across contingent teams.',
      },
      {
        title: 'Team-as-a-Service & Nearshore Pods',
        description:
          'Cohesive, pre-aligned multi-role delivery teams scaled up or down in sync with quarterly roadmap priorities.',
      },
    ],
    businessChallenges: [
      'Generic recruitment agencies forwarding unvetted resumes that waste engineering leadership time',
      'Extended time-to-fill on specialized cloud, AI, cybersecurity, and principal engineering roles',
      'Fluctuating project demand requiring flexible yet reliable technical workforce scaling',
      'High early-tenure attrition caused by poor technical and cultural alignment',
    ],
    outcomes: [
      { metric: '10–14 days', label: 'Average time to present technically vetted shortlists' },
      { metric: '94%', label: '12-month retention across placed permanent specialists' },
      { metric: '3.2:1', label: 'Interview-to-offer precision ratio' },
    ],
    engagementModels: [
      {
        name: 'Targeted Technical Augmentation',
        description:
          'Individual specialists embedded seamlessly into your engineering, cloud, or PMO workflows.',
      },
      {
        name: 'Managed Workforce Program',
        description:
          'Centralized talent pipeline, technical screening, onboarding, and ongoing contractor governance.',
      },
      {
        name: 'Contingent-to-Permanent & Direct Search',
        description:
          'Flexible pathways to evaluate specialized contributors in live environments or hire directly for long-term leadership.',
      },
    ],
    technologies: [
      'Full-Stack & Platform Engineering',
      'Cloud Architects & DevOps / SRE',
      'Data Engineers, ML & Analytics',
      'Cybersecurity & Risk Specialists',
      'SAP, Salesforce & Enterprise ERP',
      'Technical Product & Program Leads',
    ],
    deliverables: [
      'Practitioner-Led Technical Screening Scorecards',
      'Curated Shortlist Aligned to Role & Culture',
      'Structured Onboarding & 30/60/90-Day Check-ins',
      'Workforce Utilization & Retention Reporting',
    ],
  },
];

export function getServiceBySlug(slug: string | undefined): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
