import { useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react';
import { Logo } from './Logo';
import { SERVICES } from '../data/services';
import { ServiceIcon } from './ServiceIcon';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services', hasDropdown: true },
  { label: 'Industries', to: '/industries' },
  { label: 'Careers', to: '/careers' },
  { label: 'Insights', to: '/insights' },
  { label: 'Contact Us', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const hoverOpenedAtRef = useRef(0);
  const location = useLocation();

  const isServiceActive = location.pathname.startsWith('/services');

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Vistara Global Home" onClick={() => setMobileOpen(false)}>
          <Logo />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={() => {
                  hoverOpenedAtRef.current = Date.now();
                  setServicesOpen(true);
                }}
                onMouseLeave={() => setServicesOpen(false)}
                onFocus={(e) => {
                  if (e.target.tagName === 'A' && e.target.matches(':focus-visible')) {
                    setServicesOpen(true);
                  }
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    setServicesOpen(false);
                  }
                }}
              >
                <div className="flex items-center">
                  <NavLink
                    to={item.to}
                    className={() =>
                      `inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                        isServiceActive
                          ? 'text-cobalt-600 bg-cobalt-50/70'
                          : 'text-slate-700 hover:bg-slate-100/80 hover:text-navy-900'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                  </NavLink>
                  <button
                    type="button"
                    aria-label="Toggle Services menu"
                    aria-expanded={servicesOpen}
                    onClick={() => {
                      if (Date.now() - hoverOpenedAtRef.current < 250) {
                        setServicesOpen(true);
                      } else {
                        setServicesOpen((prev) => !prev);
                      }
                    }}
                    className="-ml-2 rounded-md p-1.5 text-slate-500 transition-colors hover:text-navy-900"
                  >
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-150 ${
                        servicesOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>

                {servicesOpen && (
                  <div className="absolute left-0 top-full pt-2">
                    <div className="w-[420px] rounded-2xl border border-slate-200 bg-white p-3 shadow-xl shadow-slate-900/10">
                      <div className="mb-2 flex items-center justify-between px-3 py-1.5">
                        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
                          Service Portfolio
                        </span>
                        <Link
                          to="/services"
                          onClick={() => setServicesOpen(false)}
                          className="text-xs font-semibold text-cobalt-600 hover:text-cobalt-500"
                        >
                          View all →
                        </Link>
                      </div>
                      <div className="space-y-1">
                        {SERVICES.map((service) => (
                          <Link
                            key={service.slug}
                            to={`/services/${service.slug}`}
                            onClick={() => setServicesOpen(false)}
                            className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-slate-50"
                          >
                            <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-navy-800 transition-colors group-hover:bg-cobalt-600 group-hover:text-white">
                              <ServiceIcon name={service.iconName} className="h-4 w-4" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-navy-900 group-hover:text-cobalt-600">
                                {service.title}
                              </p>
                              <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">
                                {service.tagline}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-cobalt-600 bg-cobalt-50/70'
                      : 'text-slate-700 hover:bg-slate-100/80 hover:text-navy-900'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy-800"
          >
            <span>Let&apos;s Connect</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-6 pt-4 lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <div key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-2.5 text-base font-medium ${
                      isActive
                        ? 'bg-cobalt-50 text-cobalt-600'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-navy-900'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
                {item.hasDropdown && (
                  <div className="ml-4 mt-1 space-y-1 border-l border-slate-200 pl-3">
                    {SERVICES.map((service) => (
                      <Link
                        key={service.slug}
                        to={`/services/${service.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-md px-2.5 py-1.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-navy-900"
                      >
                        {service.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="mt-5 border-t border-slate-100 pt-4">
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-navy-900 px-4 py-3 text-sm font-semibold text-white"
            >
              <span>Let&apos;s Connect</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
