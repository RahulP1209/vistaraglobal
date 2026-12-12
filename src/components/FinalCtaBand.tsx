import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface FinalCtaBandProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export function FinalCtaBand({
  eyebrow = 'Strategic Partnership',
  title = 'Ready to Move Your Technology Roadmap Forward?',
  description = 'Partner with Vistara Global to modernize core systems, unlock trusted data and AI capabilities, and build high-performing technical teams.',
  primaryLabel = "Let's Connect",
  primaryTo = '/contact',
  secondaryLabel = 'Explore Our Services',
  secondaryTo = '/services',
}: FinalCtaBandProps) {
  return (
    <section className="relative overflow-hidden bg-navy-900 py-20 sm:py-24">
      <div className="bg-architectural-grid-dark pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full bg-cobalt-600/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-12 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-400">
              {eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {description}
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Link
              to={primaryTo}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-cobalt-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-cobalt-500"
            >
              <span>{primaryLabel}</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to={secondaryTo}
              className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
