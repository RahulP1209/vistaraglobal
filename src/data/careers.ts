export interface JobOpening {
  id: string;
  title: string;
  department: 'Software Engineering' | 'Cloud & DevOps' | 'Data & AI' | 'Consulting & PMO' | 'Enterprise Platforms';
  location: string;
  workMode: 'Hybrid' | 'Remote' | 'On-Site';
  employmentType: 'Full-Time' | 'Contract / Consulting';
  experience: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
}

export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'VG-ENG-104',
    title: 'Senior Full-Stack Engineer (TypeScript & Node.js)',
    department: 'Software Engineering',
    location: 'New York, NY / Remote (US)',
    workMode: 'Hybrid',
    employmentType: 'Full-Time',
    experience: '5+ years',
    summary:
      'Lead design and implementation of high-reliability enterprise web platforms and API ecosystems for financial and B2B SaaS clients.',
    responsibilities: [
      'Architect modular React and TypeScript front-end systems with clean state management and accessibility.',
      'Design resilient Node.js/Python microservices, REST/GraphQL APIs, and relational database schemas.',
      'Collaborate directly with client product leaders and mentor mid-level engineers across delivery pods.',
    ],
    requirements: [
      '5+ years of production software engineering experience with TypeScript, React, and Node.js.',
      'Strong foundation in PostgreSQL performance tuning, distributed APIs, and automated testing.',
      'Clear written and verbal communication suited to executive and engineering stakeholders.',
    ],
  },
  {
    id: 'VG-CLD-209',
    title: 'Principal Cloud & DevOps Architect (AWS / Azure)',
    department: 'Cloud & DevOps',
    location: 'Chicago, IL / Remote',
    workMode: 'Remote',
    employmentType: 'Full-Time',
    experience: '8+ years',
    summary:
      'Design secure multi-account landing zones, Infrastructure-as-Code standards, and zero-downtime migration blueprints for enterprise clients.',
    responsibilities: [
      'Lead cloud architecture assessments and define target topologies across AWS and Microsoft Azure.',
      'Author reusable Terraform modules, Kubernetes deployment standards, and FinOps guardrails.',
      'Partner with client security and compliance officers to validate zero-trust controls.',
    ],
    requirements: [
      '8+ years in cloud engineering or infrastructure architecture with deep AWS or Azure expertise.',
      'Production mastery of Terraform, Kubernetes, CI/CD GitOps pipelines, and observability stacks.',
      'Track record leading enterprise cloud migrations in regulated industries.',
    ],
  },
  {
    id: 'VG-DAT-312',
    title: 'Lead Data Platform Engineer (Snowflake & dbt)',
    department: 'Data & AI',
    location: 'Toronto, ON / Hybrid',
    workMode: 'Hybrid',
    employmentType: 'Full-Time',
    experience: '6+ years',
    summary:
      'Build scalable, lineage-tracked data warehouses and real-time ELT pipelines supporting executive BI and applied AI initiatives.',
    responsibilities: [
      'Design dimensional and lakehouse data models using Snowflake, dbt, and Python/Spark.',
      'Implement automated data quality testing, SLA alerting, and role-based governance controls.',
      'Partner with analytics translators and ML engineers to operationalize predictive models.',
    ],
    requirements: [
      '6+ years of modern data engineering experience across Snowflake, BigQuery, or Databricks.',
      'Deep fluency in SQL optimization, dbt Core/Cloud, Airflow orchestration, and Python.',
      'Experience translating complex business KPIs into reliable semantic data layers.',
    ],
  },
  {
    id: 'VG-CON-405',
    title: 'Digital Transformation & Enterprise Program Lead',
    department: 'Consulting & PMO',
    location: 'London, UK / Hybrid',
    workMode: 'Hybrid',
    employmentType: 'Full-Time',
    experience: '8+ years',
    summary:
      'Guide CIOs and executive steering committees through complex system modernizations, operating-model shifts, and cross-vendor delivery.',
    responsibilities: [
      'Run executive discovery workshops and translate business objectives into phased IT roadmaps.',
      'Establish program governance, risk registers, and executive KPI reporting across multi-track teams.',
      'Coordinate closely with Vistara Global engineering and talent leads to mobilize client engagements.',
    ],
    requirements: [
      '8+ years in technology consulting, enterprise program management, or IT strategy leadership.',
      'Proven ability to align business executives, enterprise architects, and engineering squads.',
      'Background in cloud transformation, ERP modernization, or financial/healthcare systems.',
    ],
  },
  {
    id: 'VG-ERP-518',
    title: 'Senior Enterprise Integration & SAP S/4HANA Consultant',
    department: 'Enterprise Platforms',
    location: 'Dallas, TX / Hybrid',
    workMode: 'Hybrid',
    employmentType: 'Contract / Consulting',
    experience: '7+ years',
    summary:
      'Deliver clean-core ERP integrations and supply-chain data synchronization across hybrid enterprise landscapes.',
    responsibilities: [
      'Architect API and event-driven integrations between SAP S/4HANA, warehouse systems, and cloud data hubs.',
      'Lead functional-to-technical blueprint reviews and cutover readiness testing.',
      'Ensure thorough documentation and smooth knowledge transfer to client operations teams.',
    ],
    requirements: [
      '7+ years of enterprise ERP integration experience (SAP BTP, CPI, or equivalent middleware).',
      'Strong understanding of manufacturing, order-to-cash, or supply-chain workflows.',
      'Track record delivering multi-system integrations on schedule.',
    ],
  },
  {
    id: 'VG-AI-602',
    title: 'Applied AI & Machine Learning Engineer',
    department: 'Data & AI',
    location: 'Bengaluru / Remote',
    workMode: 'Remote',
    employmentType: 'Full-Time',
    experience: '4+ years',
    summary:
      'Engineer secure enterprise retrieval systems, workflow copilots, and evaluation pipelines integrated into real business platforms.',
    responsibilities: [
      'Build production RAG pipelines, structured document extraction services, and evaluation harnesses.',
      'Implement strict data privacy, latency optimization, and model-monitoring guardrails.',
      'Work alongside software and data engineers to embed AI capabilities seamlessly into client apps.',
    ],
    requirements: [
      '4+ years in software or ML engineering with production Python, vector search, and LLM orchestration.',
      'Strong engineering rigor around deterministic testing, observability, and API security.',
      'Pragmatic mindset focused on business accuracy over experimental hype.',
    ],
  },
];
