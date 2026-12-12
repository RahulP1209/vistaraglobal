import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin } from 'lucide-react';
import { Logo } from './Logo';
import { SERVICES } from '../data/services';

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              Vistara Global is an IT services, consulting, and talent solutions partner helping organizations build resilient technology platforms and high-performing teams.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-slate-400">
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-cobalt-400" />
                <a href="mailto:hello@vistaraglobal.com" className="hover:text-white">
                  hello@vistaraglobal.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-cobalt-400" />
                <span>New York • Chicago • London • Bengaluru</span>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Services
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Company
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link to="/about" className="text-slate-300 transition-colors hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/industries" className="text-slate-300 transition-colors hover:text-white">
                  Industries
                </Link>
              </li>
              <li>
                <Link to="/insights" className="text-slate-300 transition-colors hover:text-white">
                  Insights
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-slate-300 transition-colors hover:text-white">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-300 transition-colors hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Engagement CTA Card */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-400">
                Start a Conversation
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Planning a platform modernization, AI foundation, or specialized engineering buildout?
              </p>
              <Link
                to="/contact"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors hover:text-cobalt-400"
              >
                <span>Schedule a consultation</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Vistara Global Inc. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/contact" className="hover:text-slate-300">
              Privacy Policy
            </Link>
            <Link to="/contact" className="hover:text-slate-300">
              Terms of Engagement
            </Link>
            <Link to="/about" className="hover:text-slate-300">
              Governance &amp; Security
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
