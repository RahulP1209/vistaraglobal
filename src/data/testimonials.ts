export interface ClientTestimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
  category: 'Technology Solutions' | 'IT Consulting' | 'Talent Solutions';
  outcome: string;
}

export interface CandidateTestimonial {
  quote: string;
  name: string;
  placedRole: string;
  domain: string;
  highlight: string;
}

export const CLIENT_TESTIMONIALS: ClientTestimonial[] = [
  {
    quote:
      'Vistara Global stepped in not just as a vendor, but as a true architectural partner. They helped us untangle a seven-year-old legacy monolith into modular cloud services while keeping our core operations running without interruption.',
    author: 'Elena Vance',
    role: 'VP of Enterprise Engineering',
    company: 'Meridian Financial Group',
    category: 'Technology Solutions',
    outcome: 'Core platform modernized 4 months ahead of schedule',
  },
  {
    quote:
      'What separates Vistara Global from traditional staffing firms is technical credibility. Every cloud and data engineer they presented had already been vetted by practicing architects. Our hiring managers spent half the time interviewing and got stronger hires.',
    author: 'Marcus Sterling',
    role: 'Chief Information Officer',
    company: 'Northstar Health Partners',
    category: 'Talent Solutions',
    outcome: '11 specialized engineers onboarded with 100% 12-month retention',
  },
  {
    quote:
      'Their consulting leadership brought immediate clarity to our post-acquisition IT roadmap. Instead of generic slide decks, Vistara delivered a practical 18-month consolidation strategy that directly reduced duplicate infrastructure spend.',
    author: 'Priya Nair',
    role: 'Chief Operating Officer',
    company: 'Crestview Industrial Supply',
    category: 'IT Consulting',
    outcome: '28% reduction in overlapping software & cloud spend',
  },
];

export const CANDIDATE_TESTIMONIALS: CandidateTestimonial[] = [
  {
    quote:
      'Most recruiters send mass messages without understanding what a Principal Cloud Architect actually does. Vistara Global took time to understand my architectural background, prepared me thoughtfully for technical panels, and connected me to a modernization role I genuinely wanted.',
    name: 'David Chen',
    placedRole: 'Principal Cloud Architect',
    domain: 'Financial Infrastructure',
    highlight: 'Placed in 3 weeks with clear role alignment',
  },
  {
    quote:
      'Transitioning from a mid-size SaaS firm into enterprise data engineering felt daunting until I worked with Vistara Global. Their team stayed engaged well beyond my start date, checking in through my first 90 days to ensure the transition was seamless.',
    name: 'Ananya Deshmukh',
    placedRole: 'Lead Data Platform Engineer',
    domain: 'Healthcare Analytics',
    highlight: 'Career step up to enterprise architecture leadership',
  },
  {
    quote:
      'As an independent SAP and cloud integration consultant, transparency matters most to me. Vistara Global handled onboarding, client alignment, and contract logistics professionally—allowing me to stay focused purely on delivering technical value.',
    name: 'Thomas Lindqvist',
    placedRole: 'Senior Enterprise Integration Consultant',
    domain: 'Global Manufacturing',
    highlight: 'Multi-year strategic client engagement',
  },
];
