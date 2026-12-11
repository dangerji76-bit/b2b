import { useMemo, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ChevronRight, FileText, ShieldCheck, Scale, Truck, Eye, ArrowLeft } from 'lucide-react';
import { PageHero, CTASection } from '@/components/sections';
import { ScrollReveal } from '@/components/motion';
import { POLICIES, POLICY_CATEGORIES, getPolicy } from '@/data/policies';
import { IMAGES, DISCLAIMER } from '@/data/site';

const CATEGORY_ICON: Record<string, typeof FileText> = {
  'Privacy & Data': ShieldCheck,
  Legal: Scale,
  'Service & Delivery': Truck,
  'Transparency & Trust': Eye,
};

export function PolicyLibraryPage() {
  const [active, setActive] = useState<string>('All');
  const filtered = useMemo(
    () => (active === 'All' ? POLICIES : POLICIES.filter((p) => p.category === active)),
    [active]
  );

  return (
    <>
      <PageHero
        kicker="Policy Library"
        title="Fifteen published policies. No registration required."
        intro="Our complete legal and compliance library — privacy, service terms, security practices, disclosures and statements — published in full because transparency is a compliance feature, not a marketing one."
        image={IMAGES.rackClose}
      />

      <section className="section-pad py-14 lg:py-20">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter policies by category">
          {(['All', ...POLICY_CATEGORIES] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              aria-pressed={active === cat}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-all duration-200 ${
                active === cat
                  ? 'border-slate-900 bg-slate-900 text-white shadow'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400 hover:bg-slate-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-5">
          {filtered.map((p, i) => {
            const Icon = CATEGORY_ICON[p.category] ?? FileText;
            return (
              <Link
                key={p.slug}
                to={`/policies/${p.slug}`}
                data-reveal
                className="group flex gap-5 rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <span className="grid place-items-center w-11 h-11 rounded-lg bg-slate-900 text-white shrink-0">
                  <Icon className="w-5 h-5" />
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-3">
                    <span className="mono-label text-slate-500">{p.category}</span>
                    <span className="mono-label text-slate-400">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <h2 className="mt-2 font-bold text-slate-900 group-hover:text-cobalt-700 transition-colors leading-snug">
                    {p.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-2">{p.intro}</p>
                  <p className="mt-3 text-xs text-slate-500">Last updated {p.updated}</p>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-cobalt-600 group-hover:translate-x-0.5 transition-all shrink-0 self-center" aria-hidden="true" />
              </Link>
            );
          })}
        </div>
      </section>

      <CTASection image={IMAGES.rackSecure} />
    </>
  );
}

export function PolicyDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const policy = slug ? getPolicy(slug) : undefined;
  if (!policy) return <Navigate to="/policies" replace />;

  const others = POLICIES.filter((p) => p.slug !== policy.slug && p.category === policy.category).slice(0, 3);

  return (
    <>
      <PageHero kicker={`${policy.category} · Updated ${policy.updated}`} title={policy.title} intro={policy.intro} image={IMAGES.racksBlue} />

      <section className="section-pad py-14 lg:py-20">
        <div className="grid lg:grid-cols-[260px_1fr] gap-12">
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-1 border-l border-slate-200 max-h-[70vh] overflow-y-auto pr-2">
              {policy.sections.map((s) => (
                <a
                  key={s.heading}
                  href={`#${s.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`}
                  className="block border-l-2 -ml-px border-transparent pl-4 py-1.5 text-[13px] text-slate-500 hover:text-slate-900 hover:border-cobalt-500 transition-colors leading-snug"
                >
                  {s.heading}
                </a>
              ))}
              <Link to="/policies" className="mt-4 flex items-center gap-1.5 border-l-2 -ml-px border-transparent pl-4 py-1.5 text-[13px] font-medium text-cobalt-700 hover:text-cobalt-600">
                <ArrowLeft className="w-3.5 h-3.5" />
                All policies
              </Link>
            </div>
          </aside>

          <article className="max-w-3xl">
            <p className="mono-label text-slate-500 mb-8">Effective date: {policy.updated}</p>
            <div className="space-y-10">
              {policy.sections.map((s) => {
                const anchor = s.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
                return (
                  <section key={s.heading} id={anchor} className="scroll-mt-24">
                    <h2 className="text-lg lg:text-xl font-bold text-slate-900 tracking-tight leading-snug">{s.heading}</h2>
                    <div className="mt-3 space-y-3">
                      {s.body.map((para, i) => (
                        <p key={i} className="text-[15px] text-slate-700 leading-relaxed">
                          {para}
                        </p>
                      ))}
                    </div>
                    {s.bullets && (
                      <ul className="mt-4 space-y-2.5">
                        {s.bullets.map((b) => (
                          <li key={b} className="flex gap-2.5 text-[15px] text-slate-700 leading-relaxed">
                            <span className="mt-2 w-1.5 h-1.5 rounded-full bg-cobalt-500 shrink-0" aria-hidden="true" />
                            {b}
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                );
              })}
            </div>

            <div className="mt-12 rounded-xl border border-slate-200 bg-slate-100 p-6">
              <p className="mono-label text-slate-500 mb-3">Independent provider notice</p>
              <p className="text-sm text-slate-700 leading-relaxed">{DISCLAIMER}</p>
            </div>

            {others.length > 0 && (
              <div className="mt-10">
                <p className="mono-label text-slate-500 mb-4">Related policies</p>
                <div className="grid sm:grid-cols-3 gap-4">
                  {others.map((o) => (
                    <Link
                      key={o.slug}
                      to={`/policies/${o.slug}`}
                      className="rounded-lg border border-slate-200 bg-white p-4 text-sm font-medium text-slate-800 hover:border-cobalt-300 hover:text-cobalt-700 hover:shadow-sm transition-all"
                    >
                      {o.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </article>
        </div>
      </section>
    </>
  );
}
