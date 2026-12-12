import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { getInsightBySlug, INSIGHTS } from '../data/insights';
import { FinalCtaBand } from '../components/FinalCtaBand';

export function InsightDetailPage() {
  const { slug } = useParams();
  const article = getInsightBySlug(slug);

  if (!article) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-navy-900">Article Not Found</h1>
        <Link
          to="/insights"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Insights</span>
        </Link>
      </section>
    );
  }

  const related = INSIGHTS.filter((a) => a.slug !== article.slug);

  return (
    <div>
      <article className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/insights"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 hover:text-cobalt-600"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Insights</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-md bg-cobalt-50 px-2.5 py-1 font-semibold text-cobalt-600">
              {article.category}
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500">{article.publishedAt}</span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-500">{article.readTime}</span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>

          <div className="mt-6 border-b border-slate-200 pb-6">
            <p className="font-display text-sm font-bold text-navy-900">{article.author}</p>
            <p className="text-xs text-slate-500">{article.authorRole}</p>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <img
              src={article.image}
              alt={article.title}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          {/* Executive Key Takeaways */}
          <div className="mt-10 rounded-2xl border border-cobalt-200 bg-cobalt-50/50 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-cobalt-600">
              Executive Takeaways
            </p>
            <ul className="mt-4 space-y-3">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm font-medium text-navy-900">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cobalt-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body */}
          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-bold text-navy-900">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((p) => (
                    <p key={p} className="text-base leading-relaxed text-slate-700">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Related Articles */}
          <div className="mt-16 border-t border-slate-200 pt-10">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Continue Reading
            </p>
            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/insights/${item.slug}`}
                  className="group rounded-2xl border border-slate-200 p-5 transition-colors hover:border-cobalt-300 hover:bg-slate-50"
                >
                  <p className="text-xs font-semibold text-cobalt-600">{item.category}</p>
                  <h3 className="mt-2 font-display text-base font-bold text-navy-900 group-hover:text-cobalt-600">
                    {item.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <FinalCtaBand />
    </div>
  );
}
