import { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { GLOBAL_OFFICES } from '../data/company';
import { SERVICES } from '../data/services';
import { supabase } from '../lib/supabase';

const INQUIRY_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Workforce & Resource Management',
  'General Business Partnership',
  'Career & Talent Network Inquiry',
];

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [interest, setInterest] = useState(INQUIRY_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const preselected = searchParams.get('service');
    if (preselected && INQUIRY_OPTIONS.includes(preselected)) {
      setInterest(preselected);
    }
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitError(null);
    setSubmitting(true);

    const { error } = await supabase.from('contact_inquiries').insert([
      {
        full_name: name.trim(),
        work_email: email.trim(),
        organization: company.trim(),
        role_title: role.trim() || null,
        area_of_interest: interest,
        requirements_message: message.trim(),
        source_page: `${location.pathname}${location.search}`,
      },
    ]);

    setSubmitting(false);

    if (error) {
      setSubmitError(
        'We could not submit your inquiry right now. Please check your details and try again.'
      );
      return;
    }

    setSubmitted(true);
  }

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#EEF4FF] to-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-600">
              Contact Us
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
              Let&apos;s Discuss How Vistara Global Can Support Your Next Initiative
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              Whether you are scoping a custom software build, planning a cloud or AI roadmap, or scaling specialized engineering talent, connect with our advisory team for a focused conversation.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="rounded-3xl border border-slate-200 bg-[#F8FAFC] p-7 sm:p-10">
                {submitted ? (
                  <div className="py-8">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <h2 className="mt-5 font-display text-2xl font-bold text-navy-900">
                      Thank You for Reaching Out
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-slate-600">
                      We have received your inquiry regarding{' '}
                      <span className="font-semibold text-navy-900">{interest}</span>. A relevant
                      Vistara Global practice director will respond to{' '}
                      <span className="font-semibold text-navy-900">{email}</span> within one
                      business day.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setEmail('');
                        setCompany('');
                        setRole('');
                        setMessage('');
                      }}
                      className="mt-6 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-navy-900">
                        Start a Conversation
                      </h2>
                      <p className="mt-1 text-sm text-slate-500">
                        Share a brief overview of your objectives and our team will route your request to the right practice lead.
                      </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          name="fullName"
                          required
                          minLength={2}
                          maxLength={120}
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Jordan Taylor"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-cobalt-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Work Email *
                        </label>
                        <input
                          id="contact-email"
                          name="workEmail"
                          required
                          maxLength={254}
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="jordan@company.com"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-cobalt-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Organization *
                        </label>
                        <input
                          id="contact-company"
                          name="organization"
                          required
                          minLength={2}
                          maxLength={160}
                          type="text"
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Enterprise Corp"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-cobalt-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-role"
                          className="block text-xs font-semibold text-slate-700"
                        >
                          Your Role / Title
                        </label>
                        <input
                          id="contact-role"
                          name="roleTitle"
                          maxLength={160}
                          type="text"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                          placeholder="VP of Engineering / CTO"
                          className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-cobalt-500 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-interest"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Area of Interest *
                      </label>
                      <select
                        id="contact-interest"
                        name="areaOfInterest"
                        value={interest}
                        onChange={(e) => setInterest(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-cobalt-500 focus:outline-none"
                      >
                        {INQUIRY_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Project or Talent Requirements *
                      </label>
                      <textarea
                        id="contact-message"
                        name="requirementsMessage"
                        required
                        minLength={5}
                        maxLength={5000}
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your timeline, technology priorities, or team goals..."
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-navy-900 focus:border-cobalt-500 focus:outline-none"
                      />
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cobalt-600 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-500 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending Inquiry...</span>
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" />
                          <span>Send Inquiry</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Direct Channels & Offices */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-navy-800 bg-navy-900 p-7 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-400">
                  Direct Channels
                </p>
                <h2 className="mt-2 font-display text-xl font-bold">
                  Executive &amp; Client Desk
                </h2>
                <div className="mt-5 space-y-3 text-sm text-slate-300">
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-cobalt-400" />
                    <a href="mailto:hello@vistaraglobal.com" className="hover:text-white">
                      hello@vistaraglobal.com
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-cobalt-400" />
                    <span>+1 (212) 555-0184</span>
                  </div>
                </div>
                <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-relaxed text-slate-400">
                  Response Commitment: All enterprise and talent partnership inquiries receive a direct practitioner response within 1 business day.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-display text-lg font-bold text-navy-900">
                  Global Offices
                </h3>
                {GLOBAL_OFFICES.map((office) => (
                  <div
                    key={office.city}
                    className="rounded-2xl border border-slate-200 bg-white p-5"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cobalt-600">
                      {office.region}
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-navy-900">
                      {office.city}
                    </p>
                    <p className="mt-1.5 flex items-start gap-2 text-xs text-slate-500">
                      <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span>{office.address}</span>
                    </p>
                    <p className="mt-2 text-xs font-medium text-navy-800">
                      {office.email} • {office.phone}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
