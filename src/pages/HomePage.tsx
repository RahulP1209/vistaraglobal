import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Quote,
  Briefcase,
  MapPin,
  Layers,
} from 'lucide-react';
import { HeroCapabilityCanvas } from '../components/HeroCapabilityCanvas';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceIcon } from '../components/ServiceIcon';
import { FinalCtaBand } from '../components/FinalCtaBand';
import { SERVICES } from '../data/services';
import { INDUSTRIES } from '../data/industries';
import { CLIENT_TESTIMONIALS, CANDIDATE_TESTIMONIALS } from '../data/testimonials';
import { JOB_OPENINGS } from '../data/careers';
import { INSIGHTS } from '../data/insights';
import {
  CLIENT_PARTNERS,
  COMPANY_STATS,
  OUR_APPROACH_STEPS,
  WHY_VISTARA_PILLARS,
} from '../data/company';

const WHO_WE_ARE_TABS = [
  {
    id: 'purpose',
    label: 'Our Purpose',
    title: 'Bridging Strategy, Systems, and Skilled People',
    body: 'Vistara Global is a technology solutions and consulting company committed to helping businesses navigate an increasingly connected and technology-driven world. We align architectural precision with pragmatic execution so technology investments create measurable commercial momentum.',
    points: [
      'Vendor-neutral technology advice anchored in business ROI',
      'Full-lifecycle delivery from discovery through production operations',
      'Built for mid-market leaders and global enterprise organizations',
    ],
  },
  {
    id: 'expertise',
    label: 'Our Expertise',
    title: 'Comprehensive Capabilities Under One Partner',
    body: 'Rather than fragmenting software engineering, cloud modernization, data platforms, and technical staffing across disconnected vendors, we bring deep domain practitioners together into one accountable partnership.',
    points: [
      'Custom software, enterprise integration, and cloud engineering',
      'Governed data foundations, BI, and applied AI workflows',
      'Practitioner-vetted IT staffing and strategic workforce management',
    ],
  },
  {
    id: 'culture',
    label: 'People First',
    title: 'Empowering Organizations Through the Right Talent',
    body: 'Platforms and frameworks are only as effective as the teams behind them. Whether our consultants lead an end-to-end transformation or place key specialists inside your team, we prioritize long-term capability and cultural fit.',
    points: [
      'Technical screening conducted by practicing senior architects',
      'Structured onboarding and continuous post-placement support',
      'Knowledge transfer designed to strengthen internal teams',
    ],
  },
];

export function HomePage() {
  const [activeTab, setActiveTab] = useState('purpose');
  const currentTab = WHO_WE_ARE_TABS.find((t) => t.id === activeTab) ?? WHO_WE_ARE_TABS[0];

  return (
    <div>
      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-[#EEF4FF] via-[#F7FAFF] to-white">
        <div className="bg-architectural-grid pointer-events-none absolute inset-0 opacity-70" />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Hero Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-cobalt-200 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-navy-800 shadow-xs">
                <span className="h-2 w-2 rounded-full bg-cobalt-600" />
                IT Services • Strategic Consulting • Talent Solutions
              </div>

              <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-navy-900 sm:text-5xl lg:text-[54px]">
                Building What&apos;s Next Through Technology &amp; Talent.
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                We help businesses move forward through innovative technology solutions, strategic IT consulting, and talent capabilities. By bringing together the right expertise, technology, and people, we empower organizations to adapt, evolve, and achieve more.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-cobalt-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-cobalt-500"
                >
                  <span>Explore Our Services</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900 hover:bg-slate-50"
                >
                  <span>Let&apos;s Connect</span>
                </Link>
              </div>
            </div>

            {/* Hero Capability Visual */}
            <div className="lg:col-span-6">
              <HeroCapabilityCanvas />
            </div>
          </div>

          {/* Subtle Partner Strip */}
          <div className="mt-16 border-t border-slate-200/80 pt-8">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
              Trusted by forward-thinking enterprises across regulated &amp; growth sectors
            </p>
            <div className="mt-6 grid grid-cols-2 items-center justify-items-center gap-6 sm:grid-cols-3 lg:grid-cols-6">
              {CLIENT_PARTNERS.map((partner) => (
                <div
                  key={partner}
                  className="font-display text-sm font-bold tracking-wide text-slate-400 transition-colors hover:text-navy-800"
                >
                  {partner}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHO WE ARE */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Visual */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg shadow-slate-900/5">
                <img
                  src="/images/about-team.jpg"
                  alt="Vistara Global technology strategists collaborating on enterprise architecture"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="border-t border-slate-200 bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cobalt-600">
                    Integrated Advisory &amp; Delivery
                  </p>
                  <p className="mt-1 text-sm font-medium text-navy-900">
                    Technology leadership, engineering rigor, and vetted talent operating as one cohesive unit.
                  </p>
                </div>
              </div>
            </div>

            {/* Copy + Interactive Tabs + Stats */}
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Who We Are"
                title="Technology Is the Catalyst. People Are the Difference."
                description="As a comprehensive IT services and consulting partner, Vistara Global helps organizations adapt to rapid technological change with clarity, resilience, and the right technical talent."
              />

              {/* Tabs */}
              <div className="mt-8">
                <div className="inline-flex flex-wrap gap-2 rounded-xl bg-slate-100 p-1.5">
                  {WHO_WE_ARE_TABS.map((tab) => {
                    const active = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                          active
                            ? 'bg-navy-900 text-white shadow-xs'
                            : 'text-slate-600 hover:text-navy-900'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6">
                  <h3 className="font-display text-lg font-bold text-navy-900">
                    {currentTab.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {currentTab.body}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {currentTab.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Metrics Row */}
              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-4">
                {COMPANY_STATS.map((stat) => (
                  <div key={stat.label}>
                    <p className="font-display text-2xl font-extrabold text-navy-900 sm:text-3xl">
                      {stat.value}
                    </p>
                    <p className="mt-1 text-xs leading-snug text-slate-500">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-cobalt-600 transition-colors hover:text-cobalt-500"
                >
                  <span>Learn more about Vistara Global</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: OUR SERVICES */}
      <section className="border-y border-slate-200/80 bg-[#F8FAFC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Our Services"
              title="Comprehensive Technology Solutions. One Strategic Partner."
              description="From full-cycle software engineering and cloud modernization to strategic IT consulting and specialized workforce management, our portfolio is designed for enduring business value."
            />
            <Link
              to="/services"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-7 transition-all hover:-translate-y-0.5 hover:border-cobalt-300 hover:shadow-lg hover:shadow-slate-900/5"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cobalt-50 text-cobalt-600 transition-colors group-hover:bg-navy-900 group-hover:text-white">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </div>
                    <span className="font-display text-xs font-bold tracking-wider text-slate-400">
                      {service.id}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl font-bold text-navy-900 group-hover:text-cobalt-600">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {service.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 group-hover:text-cobalt-600">
                    <span>Explore capability</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            ))}

            {/* 6th Balanced Portfolio Card: Workforce & Integrated Solutions */}
            <Link
              to="/contact"
              className="group flex flex-col justify-between rounded-2xl border border-navy-800 bg-navy-900 p-7 text-white transition-all hover:-translate-y-0.5 hover:bg-navy-800"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-cobalt-400">
                    <Layers className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cobalt-400">
                    Tailored
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-white">
                  Workforce &amp; Custom Program Delivery
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Need a blended engagement combining technical consulting, custom engineering pods, and managed resource scaling? We structure programs around your exact roadmap.
                </p>
              </div>

              <div className="mt-6 border-t border-white/15 pt-4">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-white group-hover:text-cobalt-400">
                  <span>Discuss your requirements</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY VISTARA GLOBAL? */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                eyebrow="Why Vistara Global"
                title="Built for High-Trust Technology Partnerships"
                description="Clients choose Vistara Global because we combine executive business perspective with disciplined technical execution and people-first accountability."
              />
              <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cobalt-600">
                  Our Commitment
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  Staffing and talent solutions form a strategic pillar of our portfolio—working hand in hand with our engineering and consulting practices rather than operating as an isolated transaction.
                </p>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
              {WHY_VISTARA_PILLARS.map((pillar) => (
                <div
                  key={pillar.number}
                  className="rounded-2xl border border-slate-200/90 bg-white p-6 transition-colors hover:border-slate-300"
                >
                  <span className="font-display text-xs font-bold tracking-widest text-cobalt-600">
                    {pillar.number}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-bold text-navy-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: INDUSTRIES WE SERVE */}
      <section className="border-y border-slate-200/80 bg-[#F8FAFC] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Industries We Serve"
              title="Domain Fluency Across Complex, Regulated &amp; Growth Sectors"
              description="We adapt our engineering standards, compliance practices, and talent networks to the operational realities of each industry."
            />
            <Link
              to="/industries"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-cobalt-600 hover:text-cobalt-500"
            >
              <span>Explore industry capabilities</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry) => (
              <Link
                key={industry.id}
                to="/industries"
                className="group rounded-2xl border border-slate-200/90 bg-white p-7 transition-all hover:border-cobalt-300 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-navy-900 transition-colors group-hover:bg-cobalt-600 group-hover:text-white">
                    <Building2 className="h-4.5 w-4.5" />
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition-colors group-hover:text-cobalt-600" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-navy-900 group-hover:text-cobalt-600">
                  {industry.name}
                </h3>
                <p className="mt-1.5 text-xs font-medium text-cobalt-600">{industry.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{industry.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: OUR APPROACH */}
      <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-24">
        <div className="bg-architectural-grid-dark pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Approach"
            title="A Disciplined Path From Business Clarity to Lasting Impact"
            description="Every engagement follows a structured, transparent methodology—ensuring alignment before execution and measurable capability transfer at every milestone."
            theme="dark"
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {OUR_APPROACH_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-cobalt-600 font-display text-sm font-bold text-white">
                      {item.step}
                    </span>
                    <span className="h-px flex-1 bg-white/15 ml-4" />
                  </div>
                  <h3 className="mt-6 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Key Output
                  </p>
                  <p className="mt-1 text-xs font-medium text-cobalt-400">{item.artifact}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: CLIENT & CANDIDATE TESTIMONIALS */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Trusted Perspectives"
            title="Outcomes Backed by Clients &amp; Technology Professionals"
            description="Our reputation is built on two equally important commitments: helping businesses execute critical technology initiatives and empowering skilled professionals to advance their careers."
          />

          {/* Subsection 7A: Client Feedback */}
          <div className="mt-14">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="font-display text-xl font-bold text-navy-900">
                  Client Feedback
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Perspectives from technology, consulting, and workforce leaders
                </p>
              </div>
              <span className="hidden rounded-full bg-cobalt-50 px-3 py-1 text-xs font-semibold text-cobalt-600 sm:inline-flex">
                Enterprise &amp; Growth Partners
              </span>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
              {CLIENT_TESTIMONIALS.map((item) => (
                <div
                  key={item.author}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#F8FAFC] p-7"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Quote className="h-6 w-6 text-cobalt-600/40" />
                      <span className="rounded-md bg-white px-2.5 py-1 text-[11px] font-semibold text-navy-800 border border-slate-200">
                        {item.category}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-700">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-200/80 pt-4">
                    <p className="font-display text-sm font-bold text-navy-900">{item.author}</p>
                    <p className="text-xs text-slate-500">
                      {item.role}, {item.company}
                    </p>
                    <p className="mt-2 text-xs font-semibold text-cobalt-600">{item.outcome}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Subsection 7B: Candidate Experiences */}
          <div className="mt-16">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div>
                <h3 className="font-display text-xl font-bold text-navy-900">
                  Candidate Experiences
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  How Vistara Global helps engineers, architects, and consultants achieve their career goals
                </p>
              </div>
              <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-navy-800 sm:inline-flex">
                Placed Technology Professionals
              </span>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-3">
              {CANDIDATE_TESTIMONIALS.map((item) => (
                <div
                  key={item.name}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-xs"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Quote className="h-6 w-6 text-navy-700/30" />
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-700">
                        {item.domain}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-700">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <p className="font-display text-sm font-bold text-navy-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.placedRole}</p>
                    <p className="mt-2 text-xs font-semibold text-emerald-700">{item.highlight}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INSIGHTS PREVIEW STRIP (reinforces thought-leadership authority & connects to Insights nav) */}
      <section className="border-t border-slate-200/80 bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Insights & Perspectives"
              title="Practical Thinking for Technology &amp; Business Leaders"
              description="Architecture viewpoints, cloud modernization guidance, and workforce strategies from our principal practitioners."
            />
            <Link
              to="/insights"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 transition-colors hover:border-navy-900"
            >
              <span>All Insights</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {INSIGHTS.map((article) => (
              <Link
                key={article.slug}
                to={`/insights/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-cobalt-600">{article.category}</span>
                      <span className="text-slate-400">{article.readTime}</span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-navy-900 group-hover:text-cobalt-600">
                      {article.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-2 text-sm text-slate-600">{article.excerpt}</p>
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                    <span>{article.publishedAt}</span>
                    <span className="font-semibold text-navy-900 group-hover:text-cobalt-600">
                      Read article →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: CAREERS & OPPORTUNITIES */}
      <section className="border-t border-slate-200/80 bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="Careers & Opportunities"
                title="Build Meaningful Systems Alongside Accomplished Technologists"
                description="Whether you join our core engineering and consulting practices or partner with us for premier client engagements, Vistara Global connects skilled professionals with high-impact work."
              />
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/careers"
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                >
                  <span>Explore Open Roles</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-slate-50"
                >
                  <span>Submit Your Profile</span>
                </Link>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              {JOB_OPENINGS.slice(0, 3).map((job) => (
                <Link
                  key={job.id}
                  to={`/careers?role=${job.id}`}
                  className="group flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition-all hover:border-cobalt-300 hover:bg-white hover:shadow-sm sm:flex-row sm:items-center"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-md bg-cobalt-50 px-2.5 py-0.5 font-semibold text-cobalt-600">
                        {job.department}
                      </span>
                      <span className="text-slate-400">•</span>
                      <span className="inline-flex items-center gap-1 text-slate-600">
                        <MapPin className="h-3.5 w-3.5" />
                        {job.location}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-navy-900 group-hover:text-cobalt-600">
                      {job.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {job.employmentType} • {job.workMode} • {job.experience}
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-navy-900 group-hover:text-cobalt-600">
                    <Briefcase className="h-4 w-4" />
                    <span>View role</span>
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: FINAL CTA */}
      <FinalCtaBand />
    </div>
  );
}
