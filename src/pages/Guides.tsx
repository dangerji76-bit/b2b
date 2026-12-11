import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Clock, BookOpen, CheckCircle2, XCircle, ArrowRight, LayoutGrid } from 'lucide-react';
import { PageHero, CTASection } from '@/components/sections';
import { ScrollReveal } from '@/components/motion';
import { GUIDES, GUIDE_CATEGORIES, TRIAGE, type Guide } from '@/data/guides';
import { IMAGES } from '@/data/site';

const LEVEL_TONE: Record<Guide['level'], string> = {
  Planning: 'bg-cobalt-50 text-cobalt-700 border-cobalt-200',
  Deployment: 'bg-teal2-50 text-teal2-700 border-teal2-200',
  Operations: 'bg-slate-100 text-slate-700 border-slate-200',
};

function GuideCard({ g }: { g: Guide }) {
  return (
    <article className="group flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 h-full">
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="mono-label text-slate-500">{g.category}</span>
        <span className={`rounded-full border px-2.5 py-1 text-[11px] font-semibold ${LEVEL_TONE[g.level]}`}>{g.level}</span>
      </div>
      <h3 className="font-bold text-slate-900 leading-snug group-hover:text-cobalt-700 transition-colors">{g.title}</h3>
      <p className="mt-3 text-sm text-slate-600 leading-relaxed flex-1">{g.summary}</p>
      <ul className="mt-4 space-y-2">
        {g.takeaways.map((t) => (
          <li key={t} className="flex gap-2 text-[13px] text-slate-600 leading-relaxed">
            <CheckCircle2 className="w-4 h-4 text-teal2-600 shrink-0 mt-0.5" aria-hidden="true" />
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          {g.minutes} min read
        </span>
        <span className="inline-flex items-center gap-1.5 font-medium text-cobalt-700">
          <BookOpen className="w-3.5 h-3.5" />
          For: {g.audience}
        </span>
      </div>
    </article>
  );
}

export default function Guides() {
  const [params, setParams] = useSearchParams();
  const category = params.get('category') ?? 'All';
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GUIDES.filter((g) => {
      if (category !== 'All' && g.category !== category) return false;
      if (!q) return true;
      return (
        g.title.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.takeaways.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: GUIDES.length };
    for (const cat of GUIDE_CATEGORIES) c[cat] = GUIDES.filter((g) => g.category === cat).length;
    return c;
  }, []);

  return (
    <>
      <PageHero
        kicker="Field Guide Directory"
        title="B2B field guides, written for business operators"
        intro="Practical planning, deployment and operations guides across office networks, business print fleets and commercial camera systems. No consumer how-tos — these are the standards we apply on client engagements."
        image={IMAGES.patchCables}
      />

      {/* Triage */}
      <ScrollReveal>
        <section className="section-pad py-14 bg-white border-b border-slate-200" data-reveal>
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-7 lg:p-9">
              <p className="mono-label text-cobalt-600 mb-3">Scope Triage</p>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{TRIAGE.title}</h2>
              <p className="mt-4 text-slate-700 leading-relaxed text-[15px]">{TRIAGE.body}</p>
              <Link
                to="/enquiry"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cobalt-700 hover:text-cobalt-600"
              >
                Still unsure? Ask us through a business enquiry
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="space-y-4">
              {TRIAGE.pairs.map((p, i) => (
                <div key={i} className="grid sm:grid-cols-2 gap-3">
                  <div className="flex gap-3 rounded-lg border border-teal2-200 bg-teal2-50 p-4">
                    <CheckCircle2 className="w-5 h-5 text-teal2-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="mono-label text-teal2-700 mb-1">In scope</p>
                      <p className="text-sm text-slate-800 leading-relaxed">{p.inScope}</p>
                    </div>
                  </div>
                  <div className="flex gap-3 rounded-lg border border-slate-200 bg-slate-100 p-4">
                    <XCircle className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="mono-label text-slate-500 mb-1">Out of scope</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{p.outOfScope}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Directory */}
      <section className="section-pad py-14 lg:py-20">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <div>
            <p className="mono-label text-cobalt-600 mb-3">Directory</p>
            <h2 className="text-2xl lg:text-3xl font-extrabold text-slate-900 tracking-tight">{filtered.length} guides</h2>
          </div>
          <label className="relative w-full lg:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" aria-hidden="true" />
            <span className="sr-only">Search guides</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search guides…"
              className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-100 transition"
            />
          </label>
        </div>

        <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {(['All', ...GUIDE_CATEGORIES] as const).map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  if (cat === 'All') {
                    params.delete('category');
                    setParams(params, { replace: true });
                  } else {
                    params.set('category', cat);
                    setParams(params, { replace: true });
                  }
                }}
                aria-pressed={active}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  active
                    ? 'border-slate-900 bg-slate-900 text-white shadow'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                {cat}
                <span className={`rounded-full px-1.5 text-[11px] font-semibold ${active ? 'bg-white/20' : 'bg-slate-100 text-slate-500'}`}>
                  {counts[cat]}
                </span>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-12 rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="font-semibold text-slate-900">No guides match that search.</p>
            <p className="mt-2 text-sm text-slate-600">Try a different term, or clear the filters.</p>
            <button
              onClick={() => {
                setQuery('');
                params.delete('category');
                setParams(params, { replace: true });
              }}
              className="mt-5 inline-flex rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-cobalt-700 transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filtered.map((g) => (
              <div key={g.slug} data-reveal className="h-full">
                <GuideCard g={g} />
              </div>
            ))}
          </div>
        )}
      </section>

      <CTASection image={IMAGES.fiber} />
    </>
  );
}
