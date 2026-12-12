import { ArrowUpRight, CheckCircle2, Layers, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';

export function HeroCapabilityCanvas() {
  return (
    <div className="relative mx-auto w-full max-w-[540px]">
      {/* Soft ambient corporate glow */}
      <div className="pointer-events-none absolute -inset-4 rounded-3xl bg-gradient-to-tr from-cobalt-500/10 via-sky-200/20 to-navy-900/5 blur-2xl" />

      <div className="relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xl shadow-slate-900/8 sm:p-7">
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cobalt-600">
              Unified Delivery Model
            </p>
            <h3 className="mt-1 font-display text-base font-bold text-navy-900">
              Technology, Strategy &amp; Talent Alignment
            </h3>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
            Enterprise Ready
          </span>
        </div>

        {/* Three Integrated Pillars */}
        <div className="mt-5 space-y-3">
          <Link
            to="/services/software-development"
            className="group flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 transition-colors hover:border-cobalt-200 hover:bg-cobalt-50/40"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-navy-900 text-white">
                <Layers className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-navy-900 group-hover:text-cobalt-600">
                  Engineering &amp; Cloud Modernization
                </p>
                <p className="text-xs text-slate-500">
                  Custom Software • Cloud Landing Zones • Applied AI
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cobalt-600" />
          </Link>

          <Link
            to="/services/it-consulting"
            className="group flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 transition-colors hover:border-cobalt-200 hover:bg-cobalt-50/40"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cobalt-600 text-white">
                <ShieldCheck className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-navy-900 group-hover:text-cobalt-600">
                  Strategic IT Consulting
                </p>
                <p className="text-xs text-slate-500">
                  Architecture Roadmaps • Transformation Governance
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cobalt-600" />
          </Link>

          <Link
            to="/services/it-staffing-talent"
            className="group flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 transition-colors hover:border-cobalt-200 hover:bg-cobalt-50/40"
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-800 text-white">
                <Users className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-navy-900 group-hover:text-cobalt-600">
                  IT Staffing &amp; Workforce Solutions
                </p>
                <p className="text-xs text-slate-500">
                  Practitioner-Vetted Specialists • Resource Management
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cobalt-600" />
          </Link>
        </div>

        {/* Bottom Metric Strip */}
        <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl bg-navy-900 p-4 text-white">
          <div>
            <p className="font-display text-xl font-bold">98%</p>
            <p className="mt-0.5 text-[11px] text-slate-300">Client Retention</p>
          </div>
          <div className="border-l border-white/15 pl-3">
            <p className="font-display text-xl font-bold">140+</p>
            <p className="mt-0.5 text-[11px] text-slate-300">Projects Delivered</p>
          </div>
          <div className="border-l border-white/15 pl-3">
            <p className="font-display text-xl font-bold">14d</p>
            <p className="mt-0.5 text-[11px] text-slate-300">Avg. Talent Match</p>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-cobalt-600" />
            ISO-aligned delivery &amp; security practices
          </span>
          <span className="font-medium text-navy-800">Global Delivery</span>
        </div>
      </div>
    </div>
  );
}
