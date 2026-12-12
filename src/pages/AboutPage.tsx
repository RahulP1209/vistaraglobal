import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Globe2, Shield, Sparkles, Users } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { FinalCtaBand } from '../components/FinalCtaBand';
import { COMPANY_STATS, GLOBAL_OFFICES } from '../data/company';

const CORE_VALUES = [
  {
    icon: Shield,
    title: 'Architectural Integrity',
    description:
      'We recommend what is structurally sound for your business over the next five years—never quick patches that create long-term technical debt.',
  },
  {
    icon: Users,
    title: 'Respect for Craft & People',
    description:
      'Great software and transformations come from empowered professionals. We vet rigorously, onboard thoughtfully, and invest in long-term relationships.',
  },
  {
    icon: Globe2,
    title: 'Global Perspective, Local Accountability',
    description:
      'With advisory and engineering hubs across North America, Europe, and Asia-Pacific, we combine time-zone alignment with global specialized talent.',
  },
  {
    icon: Sparkles,
    title: 'Measurable Business Value',
    description:
      'Every sprint, migration wave, and talent placement is anchored to concrete operational, financial, or customer outcomes.',
  },
];

export function AboutPage() {
  return (
    <div>
      {/* Page Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#EEF4FF] to-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-600">
                About Vistara Global
              </p>
              <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
                Technology Is the Catalyst. People Are the Difference.
              </h1>
              <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
                Vistara Global was founded on a straightforward observation: organizations rarely struggle because of a shortage of tools—they struggle when technology strategy, software engineering, and talent execution operate in separate silos.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                We unite those disciplines into one accountable partner—delivering custom applications, resilient cloud infrastructure, governed data &amp; AI, strategic IT consulting, and practitioner-vetted talent solutions.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 hover:bg-slate-50"
                >
                  <span>Connect With Leadership</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
                <img
                  src="/images/about-team.jpg"
                  alt="Vistara Global leadership and architecture review"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="mt-16 grid grid-cols-2 gap-6 rounded-2xl border border-slate-200 bg-white p-8 shadow-xs sm:grid-cols-4">
            {COMPANY_STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl font-extrabold text-navy-900">{stat.value}</p>
                <p className="mt-1 text-xs font-medium text-slate-500 sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-8 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-600">
                Our Mission
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold text-navy-900">
                Empower Organizations to Adapt, Evolve, and Achieve More
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                We help businesses navigate complex technological change by combining sound architecture, pragmatic consulting, and deeply vetted technical talent—delivering solutions that remain sustainable long after launch.
              </p>
            </div>

            <div className="rounded-2xl border border-navy-800 bg-navy-900 p-8 text-white sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-400">
                Our Vision
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold text-white">
                The Most Trusted Mid-Market &amp; Enterprise Technology Partner
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                To set the benchmark for how technology services and workforce capability work together—earning multi-year client trust through clarity, engineering rigor, and genuine accountability.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How Technology, Consulting & Talent Converge */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Model"
            title="Three Integrated Pillars of Client Success"
            description="Staffing and talent acquisition are most effective when informed by real architecture and delivery context."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: 'Technology & Engineering Solutions',
                items: [
                  'Custom enterprise application development',
                  'Cloud infrastructure & automated DevSecOps',
                  'Governed data warehouses & applied AI',
                ],
              },
              {
                title: 'Strategic IT Consulting',
                items: [
                  'Target enterprise architecture & roadmapping',
                  'Digital operating model transformation',
                  'Program governance & technology due diligence',
                ],
              },
              {
                title: 'Talent & Workforce Management',
                items: [
                  'Practitioner-vetted technical contract & direct hire',
                  'Dedicated cross-functional engineering pods',
                  'Structured onboarding & workforce continuity',
                ],
              },
            ].map((pillar) => (
              <div key={pillar.title} className="rounded-2xl border border-slate-200 bg-white p-7">
                <h3 className="font-display text-lg font-bold text-navy-900">{pillar.title}</h3>
                <ul className="mt-5 space-y-3">
                  {pillar.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Operating Principles"
            title="The Standards That Guide Every Engagement"
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="rounded-2xl border border-slate-200 p-6">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cobalt-50 text-cobalt-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-navy-900">{val.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Global Presence */}
      <section className="border-t border-slate-200 bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Global Footprint"
            title="Regional Advisory &amp; Delivery Centers"
            description="Supporting clients seamlessly across North American, European, and Asia-Pacific time zones."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {GLOBAL_OFFICES.map((office) => (
              <div key={office.city} className="rounded-2xl border border-slate-200 bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cobalt-600">
                  {office.region}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-navy-900">{office.city}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{office.address}</p>
                <p className="mt-4 text-xs font-medium text-navy-800">{office.email}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
