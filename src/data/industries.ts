export interface IndustryItem {
  id: string;
  name: string;
  tagline: string;
  summary: string;
  challenges: string[];
  solutions: string[];
  sampleImpact: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'financial-services',
    name: 'Financial Services & FinTech',
    tagline: 'Resilient platforms, regulatory precision, and real-time risk intelligence.',
    summary:
      'We help banks, wealth platforms, insurers, and payment providers modernize core systems, strengthen compliance posture, and deliver frictionless digital client experiences.',
    challenges: [
      'Legacy core banking and claims architectures slowing product innovation',
      'Strict auditability, data lineage, and regulatory reporting demands',
      'Shortage of specialized cloud security and quantitative data talent',
    ],
    solutions: [
      'API-led core modernization & real-time payment integration',
      'Automated compliance data pipelines & cloud security governance',
      'Specialized FinTech engineering and risk-analytics talent pods',
    ],
    sampleImpact: '42% faster regulatory reporting cycle for a regional institutional wealth platform.',
  },
  {
    id: 'healthcare-life-sciences',
    name: 'Healthcare & Life Sciences',
    tagline: 'Interoperable patient ecosystems and compliant data foundations.',
    summary:
      'Supporting healthcare networks, diagnostic innovators, and life-sciences enterprises with HIPAA-aligned cloud infrastructure, interoperability platforms, and clinical analytics.',
    challenges: [
      'Fragmented EHR and clinical systems creating care-coordination blind spots',
      'Stringent patient privacy and PHI governance across cloud workloads',
      'Scaling reliable digital patient portals without burdening clinical staff',
    ],
    solutions: [
      'HL7/FHIR integration architectures and secure patient portals',
      'Governed healthcare data lakes for operational & clinical insights',
      'Vetted health-tech engineers and compliance-savvy cloud architects',
    ],
    sampleImpact: 'Unified 14 regional clinic data feeds into a single real-time operational view.',
  },
  {
    id: 'manufacturing-supply-chain',
    name: 'Manufacturing & Supply Chain',
    tagline: 'Connected operations, ERP modernization, and predictive visibility.',
    summary:
      'Empowering industrial manufacturers, logistics providers, and distributors to connect plant-floor telemetry with enterprise planning and resilient supply-chain analytics.',
    challenges: [
      'Disconnected ERP, warehouse, and carrier systems limiting inventory visibility',
      'Reactive maintenance schedules increasing unplanned equipment downtime',
      'Manual forecasting across multi-tier supplier networks',
    ],
    solutions: [
      'ERP integration and modern order-management applications',
      'Predictive demand, inventory, and equipment telemetry analytics',
      'Dedicated SAP, cloud data, and automation engineering specialists',
    ],
    sampleImpact: '19% reduction in safety-stock holding costs via unified demand intelligence.',
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-Commerce',
    tagline: 'Omnichannel commerce architectures engineered for peak demand.',
    summary:
      'Partnering with multi-brand retailers and digital commerce leaders to build high-converting storefronts, real-time inventory sync, and personalized customer analytics.',
    challenges: [
      'Monolithic commerce platforms struggling during seasonal traffic spikes',
      'Inconsistent customer and inventory data across online and physical channels',
      'High cost of maintaining custom checkout and fulfillment integrations',
    ],
    solutions: [
      'Composable commerce platforms and elastic cloud autoscaling',
      'Unified customer 360 & margin analytics dashboards',
      'Rapid front-end, platform, and QA engineering scaling ahead of peak seasons',
    ],
    sampleImpact: 'Zero downtime across 4x peak holiday traffic with 26% faster checkout performance.',
  },
  {
    id: 'energy-utilities',
    name: 'Energy & Utilities',
    tagline: 'Modern grid analytics, field workforce platforms, and resilient infrastructure.',
    summary:
      'Helping energy operators and infrastructure providers modernize asset monitoring, streamline field operations, and build secure, scalable cloud data foundations.',
    challenges: [
      'Aging operational software lacking mobile field-service capabilities',
      'High-volume sensor and meter telemetry difficult to analyze in real time',
      'Critical-infrastructure security and reliability expectations',
    ],
    solutions: [
      'Field workforce applications and outage-response portals',
      'Streaming telemetry ingestion and predictive asset-health analytics',
      'Cleared infrastructure, cloud security, and enterprise data specialists',
    ],
    sampleImpact: 'Reduced field dispatch coordination latency by 35% across regional operations.',
  },
  {
    id: 'technology-saas',
    name: 'Technology & B2B SaaS',
    tagline: 'Accelerated product roadmaps and scalable multi-tenant engineering.',
    summary:
      'Collaborating with growth-stage software companies and enterprise SaaS vendors to scale architecture, embed AI capabilities, and expand high-caliber engineering capacity.',
    challenges: [
      'Ambitious product roadmaps outpacing internal hiring bandwidth',
      'Multi-tenant performance and enterprise security readiness for upmarket deals',
      'Integrating applied AI features securely into existing SaaS workflows',
    ],
    solutions: [
      'Co-engineered feature squads and multi-tenant architecture hardening',
      'SOC 2-aligned cloud infrastructure and automated release pipelines',
      'Senior full-stack, DevOps, and AI/ML talent on demand',
    ],
    sampleImpact: 'Delivered enterprise SSO, audit logging, and AI workspace search in 10 weeks.',
  },
];
