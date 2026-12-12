import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { INSIGHTS } from '../data/insights';
import { FinalCtaBand } from '../components/FinalCtaBand';

const CATEGORIES = ['All', 'Cloud & Infrastructure', 'Data & Applied AI', 'IT Strategy'] as const;

export function InsightsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const filteredArticles =
    selectedCategory === 'All'
      ? INSIGHTS
      : INSIGHTS.filter((a) => a.category === selectedCategory);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-b from-[#EEF4FF] to-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cobalt-600">
              Insights &amp; Perspectives
            </p>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-navy-900 sm:text-5xl">
              Executive Briefings on Architecture, Data &amp; Talent Strategy
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-600 sm:text-lg">
              Practical perspectives from Vistara Global&apos;s principal architects, consulting leaders, and practice heads—focused on real-world enterprise execution.
            </p>
          </div>

          {/* Category Filter */}
          <div className="mt-10 flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                  selectedCategory === category
                    ? 'bg-navy-900 text-white'
                    : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <Link
                key={article.slug}
                to={`/insights/${article.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="aspect-[16/9] overflow-hidden bg-slate-100">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-cobalt-600">{article.category}</span>
                      <span className="text-slate-400">{article.readTime}</span>
                    </div>
                    <h2 className="mt-3 font-display text-xl font-bold leading-snug text-navy-900 group-hover:text-cobalt-600">
                      {article.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{article.excerpt}</p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs">
                    <div>
                      <p className="font-semibold text-navy-900">{article.author}</p>
                      <p className="text-slate-400">{article.publishedAt}</p>
                    </div>
                    <span className="inline-flex items-center gap-1 font-semibold text-cobalt-600">
                      <span>Read</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBand />
    </div>
  );
}
