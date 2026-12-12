import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, AlertCircle, Layers } from 'lucide-react';
import { getServiceBySlug, SERVICES } from '../data/services';
import { ServiceIcon } from '../components/ServiceIcon';
import { FinalCtaBand } from '../components/FinalCtaBand';

export function ServiceDetailPage() {
  const { slug } = useParams();
  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-600">
          Service Not Found
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold text-navy-900">
          The requested service page could not be located.
        </h1>
        <p className="mt-4 text-slate-600">
          Explore our complete portfolio of technology, consulting, and talent capabilities below.
        </p>
        <Link
          to="/services"
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Services</span>
        </Link>
      </section>
    );
  }

  const otherServices = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#EEF4FF] to-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 hover:text-cobalt-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Services</span>
          </Link>

          <div className="mt-8 grid items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-3 rounded-xl border border-cobalt-200 bg-white px-3.5 py-2 shadow-xs">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cobalt-600 text-white">
                  <ServiceIcon name={service.iconName} className="h-4 w-4" />
                </div>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-navy-900">
                  Practice {service.id}
                </span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 text-lg font-medium text-cobalt-600">{service.tagline}</p>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {service.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-cobalt-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-500"
                >
                  <span>Request a Consultation</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/industries"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-navy-900 hover:bg-slate-50"
                >
                  <span>See Industry Applications</span>
                </Link>
              </div>
            </div>

            {/* Outcomes Box */}
            <div className="rounded-2xl border border-navy-800 bg-navy-900 p-7 text-white lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-400">
                Measured Delivery Impact
              </p>
              <div className="mt-6 space-y-6">
                {service.outcomes.map((item) => (
                  <div key={item.label} className="border-b border-white/10 pb-5 last:border-0 last:pb-0">
                    <p className="font-display text-3xl font-extrabold text-white">{item.metric}</p>
                    <p className="mt-1 text-sm text-slate-300">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-600">
              Core Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-navy-900">
              How We Deliver Value in {service.shortTitle}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {service.capabilities.map((cap) => (
              <div key={cap.title} className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7">
                <div className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-cobalt-600" />
                  <h3 className="font-display text-lg font-bold text-navy-900">{cap.title}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenges & Deliverables */}
      <section className="border-y border-slate-200 bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Challenges */}
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-600">
                Common Business Bottlenecks
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-navy-900">
                Challenges We Help Solve
              </h3>
              <ul className="mt-6 space-y-4">
                {service.businessChallenges.map((challenge) => (
                  <li key={challenge} className="flex items-start gap-3 text-sm text-slate-700">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-navy-700" />
                    <span>{challenge}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deliverables & Tech Stack */}
            <div className="rounded-2xl border border-slate-200 bg-white p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-600">
                Tangible Artifacts
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-navy-900">
                Key Deliverables &amp; Domains
              </h3>
              <ul className="mt-6 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm font-medium text-navy-900">
                    <Layers className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-slate-100 pt-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Core Platforms &amp; Domains
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">
            Engagement Options
          </h2>
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {service.engagementModels.map((model) => (
              <div key={model.name} className="rounded-2xl border border-slate-200 p-6">
                <h3 className="font-display text-lg font-bold text-navy-900">{model.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{model.description}</p>
              </div>
            ))}
          </div>

          {/* Other Services */}
          <div className="mt-16 border-t border-slate-200 pt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Explore Related Capabilities
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  to={`/services/${other.slug}`}
                  className="group rounded-xl border border-slate-200 p-4 transition-colors hover:border-cobalt-300 hover:bg-slate-50"
                >
                  <p className="font-display text-sm font-bold text-navy-900 group-hover:text-cobalt-600">
                    {other.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Explore practice →</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBand
        title={`Discuss Your ${service.shortTitle} Goals`}
        description="Speak directly with a Vistara Global practice lead to scope architecture options, delivery timelines, or specialist team capacity."
      />
    </div>
  );
}
