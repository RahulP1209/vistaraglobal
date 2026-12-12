import { Link } from 'react-router-dom';
import { ArrowRight, Building2, CheckCircle2 } from 'lucide-react';
import { INDUSTRIES } from '../data/industries';
import { FinalCtaBand } from '../components/FinalCtaBand';

export function IndustriesPage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#EEF4FF] to-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-600">
              Industries We Serve
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
              Technology &amp; Talent Shaped Around Sector Realities
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              Every industry carries distinct regulatory obligations, operational rhythms, and customer expectations. Our practitioners bring domain fluency so solutions work in the real world from day one.
            </p>
          </div>
        </div>
      </section>

      {/* Industry Cards */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-8">
            {INDUSTRIES.map((industry) => (
              <div
                key={industry.id}
                className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-10"
              >
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-white">
                      <Building2 className="h-5 w-5" />
                    </div>
                    <h2 className="mt-5 font-display text-2xl font-bold text-navy-900">
                      {industry.name}
                    </h2>
                    <p className="mt-1.5 text-sm font-medium text-cobalt-600">
                      {industry.tagline}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                      {industry.summary}
                    </p>

                    <div className="mt-6 rounded-xl border border-cobalt-200 bg-cobalt-50/70 p-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cobalt-600">
                        Representative Impact
                      </p>
                      <p className="mt-1 text-sm font-semibold text-navy-900">
                        {industry.sampleImpact}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                        Sector Challenges
                      </p>
                      <ul className="mt-4 space-y-3">
                        {industry.challenges.map((item) => (
                          <li key={item} className="text-sm leading-relaxed text-slate-600">
                            • {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-slate-200 bg-white p-6">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cobalt-600">
                        How Vistara Global Helps
                      </p>
                      <ul className="mt-4 space-y-3">
                        {industry.solutions.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-navy-900">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-600" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6 border-t border-slate-100 pt-4">
                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-cobalt-600 hover:text-cobalt-500"
                        >
                          <span>Discuss a sector initiative</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
