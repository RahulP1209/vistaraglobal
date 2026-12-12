import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../data/services';
import { ServiceIcon } from '../components/ServiceIcon';
import { SectionHeading } from '../components/SectionHeading';
import { FinalCtaBand } from '../components/FinalCtaBand';

export function ServicesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#EEF4FF] to-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-600">
              Service Portfolio
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
              Comprehensive Technology Solutions. One Strategic Partner.
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              Vistara Global delivers integrated IT services, strategic technology consulting, software engineering, cloud &amp; AI modernization, and specialized workforce solutions tailored to business outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Services Detailed List */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {SERVICES.map((service) => (
              <div
                key={service.slug}
                className="grid gap-8 rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-10 lg:grid-cols-12 lg:items-center"
              >
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white">
                      <ServiceIcon name={service.iconName} className="h-5 w-5" />
                    </div>
                    <span className="font-display text-xs font-bold tracking-[0.16em] text-cobalt-600">
                      SERVICE {service.id}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-2xl font-bold text-navy-900 sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-2 text-sm font-medium text-cobalt-600">{service.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                    {service.heroDescription}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                    Core Capabilities
                  </p>
                  <ul className="mt-4 space-y-3">
                    {service.capabilities.map((cap) => (
                      <li key={cap.title} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-600" />
                        <span className="font-medium">{cap.title}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 border-t border-slate-100 pt-5">
                    <Link
                      to={`/services/${service.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cobalt-600"
                    >
                      <span>Explore {service.shortTitle}</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement Flexibility */}
      <section className="border-t border-slate-200 bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Engagement Models"
            title="Structured Around Your Operating Reality"
            description="Every organization balances internal teams, budget cycles, and urgency differently. We structure engagements around three adaptable models."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                name: 'Project & Outcome Delivery',
                description:
                  'Milestone-governed engineering, cloud migration, or data platform initiatives owned end-to-end by Vistara Global.',
              },
              {
                name: 'Dedicated Cross-Functional Pods',
                description:
                  'Cohesive squads of architects, engineers, QA, and analysts embedded directly alongside your product and IT leadership.',
              },
              {
                name: 'Strategic Staffing & Workforce Programs',
                description:
                  'Practitioner-vetted technical specialists, contract-to-hire pipelines, and ongoing resource management.',
              },
            ].map((model) => (
              <div key={model.name} className="rounded-2xl border border-slate-200 bg-white p-7">
                <h3 className="font-display text-lg font-bold text-navy-900">{model.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{model.description}</p>
                <Link
                  to="/contact"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-600 hover:text-cobalt-500"
                >
                  <span>Discuss this model</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
