import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Briefcase,
  CheckCircle2,
  Clock,
  Loader2,
  MapPin,
  Search,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { JOB_OPENINGS, type JobOpening } from '../data/careers';
import { CANDIDATE_TESTIMONIALS } from '../data/testimonials';
import { SectionHeading } from '../components/SectionHeading';
import { supabase } from '../lib/supabase';

const DEPARTMENTS = [
  'All Departments',
  'Software Engineering',
  'Cloud & DevOps',
  'Data & AI',
  'Consulting & PMO',
  'Enterprise Platforms',
] as const;

export function CareersPage() {
  const [searchParams] = useSearchParams();
  const [selectedDepartment, setSelectedDepartment] = useState<string>('All Departments');
  const [searchTerm, setSearchTerm] = useState('');
  const [activeJob, setActiveJob] = useState<JobOpening | null>(null);
  const [submittedJobId, setSubmittedJobId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantLinkedin, setApplicantLinkedin] = useState('');
  const [applicantNote, setApplicantNote] = useState('');

  useEffect(() => {
    const roleId = searchParams.get('role');
    if (roleId) {
      const found = JOB_OPENINGS.find((j) => j.id === roleId);
      if (found) setActiveJob(found);
    }
  }, [searchParams]);

  const filteredJobs = JOB_OPENINGS.filter((job) => {
    const matchesDept =
      selectedDepartment === 'All Departments' || job.department === selectedDepartment;
    const matchesSearch =
      searchTerm.trim() === '' ||
      job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.summary.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDept && matchesSearch;
  });

  async function handleApplySubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!activeJob) return;
    setSubmitError(null);
    setSubmitting(true);

    const { error } = await supabase.from('career_applications').insert([
      {
        job_id: activeJob.id,
        job_title: activeJob.title,
        department: activeJob.department,
        applicant_name: applicantName.trim(),
        applicant_email: applicantEmail.trim(),
        linkedin_or_portfolio_url: applicantLinkedin.trim(),
        experience_summary: applicantNote.trim() || null,
      },
    ]);

    setSubmitting(false);

    if (error) {
      setSubmitError(
        'Unable to submit your application right now. Please verify your details (including a valid https:// URL) and try again.'
      );
      return;
    }

    setSubmittedJobId(activeJob.id);
    setApplicantName('');
    setApplicantEmail('');
    setApplicantLinkedin('');
    setApplicantNote('');
  }

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#EEF4FF] to-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-600">
              Careers &amp; Opportunities
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
              Do Your Best Technical Work With Teams That Value Craft
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              Join Vistara Global&apos;s internal engineering and consulting practices, or connect with our talent team for high-impact advisory and specialist opportunities across leading enterprises.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {[
              {
                icon: Sparkles,
                title: 'Complex, Modern Challenges',
                text: 'Work on cloud modernization, governed data architectures, and production enterprise systems.',
              },
              {
                icon: Users,
                title: 'Practitioner-Led Culture',
                text: 'Collaborate with principal architects and engineering leaders who value clarity over bureaucracy.',
              },
              {
                icon: Briefcase,
                title: 'Transparent Career Growth',
                text: 'Clear expectations, thoughtful client alignment, and ongoing support through every engagement.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cobalt-50 text-cobalt-600">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-display text-base font-bold text-navy-900">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Roles */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Open Positions"
            title="Current Engineering, Consulting &amp; Specialist Roles"
            description="Filter by practice area or search by title and location."
          />

          {/* Filters */}
          <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {DEPARTMENTS.map((dept) => (
                <button
                  key={dept}
                  type="button"
                  onClick={() => setSelectedDepartment(dept)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    selectedDepartment === dept
                      ? 'bg-navy-900 text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="careers-role-search"
                name="roleSearch"
                aria-label="Search roles or location"
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search roles or location..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-navy-900 placeholder:text-slate-400 focus:border-cobalt-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Role List */}
          <div className="mt-8 space-y-4">
            {filteredJobs.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
                <p className="font-display text-lg font-bold text-navy-900">
                  No matching roles found
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  Try clearing your filters or submit a general profile through our Contact page.
                </p>
              </div>
            ) : (
              filteredJobs.map((job) => (
                <div
                  key={job.id}
                  className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-colors hover:border-cobalt-300 hover:bg-white sm:p-7 lg:flex-row lg:items-center"
                >
                  <div className="max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2.5 text-xs">
                      <span className="rounded-md bg-cobalt-50 px-2.5 py-1 font-semibold text-cobalt-600">
                        {job.department}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-600">
                        <MapPin className="h-3.5 w-3.5" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-600">
                        <Clock className="h-3.5 w-3.5" />
                        {job.workMode} • {job.employmentType}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-navy-900">
                      {job.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{job.summary}</p>
                  </div>

                  <div className="shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedJobId(null);
                        setSubmitError(null);
                        setActiveJob(job);
                      }}
                      className="inline-flex items-center justify-center rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-cobalt-600"
                    >
                      View Details &amp; Apply
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Candidate Experiences */}
      <section className="border-t border-slate-200 bg-[#F8FAFC] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Candidate Perspectives"
            title="Hear From Technologists We&apos;ve Placed &amp; Supported"
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {CANDIDATE_TESTIMONIALS.map((item) => (
              <div key={item.name} className="rounded-2xl border border-slate-200 bg-white p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-cobalt-600">
                  {item.domain}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-5 border-t border-slate-100 pt-4">
                  <p className="font-display text-sm font-bold text-navy-900">{item.name}</p>
                  <p className="text-xs text-slate-500">{item.placedRole}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Job Detail & Application Modal */}
      {activeJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="job-modal-title"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-cobalt-600">
                  {activeJob.id} • {activeJob.department}
                </span>
                <h2
                  id="job-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-navy-900"
                >
                  {activeJob.title}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {activeJob.location} • {activeJob.workMode} • {activeJob.experience}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveJob(null)}
                aria-label="Close role details"
                className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-50 hover:text-navy-900"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5 text-sm text-slate-700">
              <p className="leading-relaxed">{activeJob.summary}</p>

              <div>
                <h3 className="font-display text-sm font-bold text-navy-900">
                  Key Responsibilities
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {activeJob.responsibilities.map((r) => (
                    <li key={r} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-600" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-sm font-bold text-navy-900">
                  Qualifications
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {activeJob.requirements.map((req) => (
                    <li key={req} className="text-slate-600">
                      • {req}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Application Form */}
            <div className="mt-7 border-t border-slate-200 pt-6">
              {submittedJobId === activeJob.id ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                  <p className="font-display text-base font-bold text-emerald-900">
                    Application Received
                  </p>
                  <p className="mt-1 text-sm text-emerald-800">
                    Thank you for applying for {activeJob.title}. Our technical talent team reviews every profile directly and will follow up within 2 business days.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4">
                  <h3 className="font-display text-base font-bold text-navy-900">
                    Submit Application
                  </h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="apply-name"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Full Name *
                      </label>
                      <input
                        id="apply-name"
                        name="applicantName"
                        required
                        minLength={2}
                        maxLength={120}
                        type="text"
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-cobalt-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="apply-email"
                        className="block text-xs font-semibold text-slate-700"
                      >
                        Email Address *
                      </label>
                      <input
                        id="apply-email"
                        name="applicantEmail"
                        required
                        maxLength={254}
                        type="email"
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        placeholder="alex@example.com"
                        className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-cobalt-500 focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="apply-linkedin"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      LinkedIn or Portfolio URL *
                    </label>
                    <input
                      id="apply-linkedin"
                      name="applicantLinkedin"
                      required
                      maxLength={500}
                      type="url"
                      value={applicantLinkedin}
                      onChange={(e) => setApplicantLinkedin(e.target.value)}
                      placeholder="https://linkedin.com/in/yourprofile"
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-cobalt-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="apply-note"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Brief Summary of Relevant Experience
                    </label>
                    <textarea
                      id="apply-note"
                      name="applicantNote"
                      maxLength={5000}
                      rows={3}
                      value={applicantNote}
                      onChange={(e) => setApplicantNote(e.target.value)}
                      placeholder="Highlight recent architecture, engineering, or consulting work..."
                      className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-cobalt-500 focus:outline-none"
                    />
                  </div>
                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" />
                      <span>{submitError}</span>
                    </div>
                  )}
                  <div className="flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => setActiveJob(null)}
                      className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-60"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-lg bg-cobalt-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-cobalt-500 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                      <span>{submitting ? 'Submitting...' : 'Submit Application'}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
