import { useState } from 'react';
import { MapPin, Building2, Check, ArrowRight, Quote } from 'lucide-react';
import { Link } from 'react-router-dom';
import { IMAGES, REGION_DISCLOSURE } from '@/data/site';
import { ScrollReveal } from '@/components/motion';

export function PageHero({
  kicker,
  title,
  intro,
  image,
}: {
  kicker: string;
  title: string;
  intro: string;
  image: string;
}) {
  return (
    <section className="relative bg-slate-900 overflow-hidden">
      <img
        src={image}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-25"
        loading="eager"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/85 to-slate-900/40" aria-hidden="true" />
      <div className="section-pad relative py-16 lg:py-24 max-w-3xl">
        <p className="mono-label text-teal2-400 mb-4">{kicker}</p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">{title}</h1>
        <p className="mt-5 text-base lg:text-lg text-slate-300 leading-relaxed">{intro}</p>
      </div>
    </section>
  );
}

export function RegionToggle({ compact = false }: { compact?: boolean }) {
  const [region, setRegion] = useState<'india' | 'us'>('india');
  const items = [
    { id: 'india' as const, label: 'India', icon: MapPin, tone: 'bg-teal2-600' },
    { id: 'us' as const, label: 'United States', icon: Building2, tone: 'bg-cobalt-600' },
  ];
  const active = items.find((i) => i.id === region)!;
  return (
    <div className={compact ? '' : 'space-y-5'}>
      <div
        className="inline-flex rounded-lg border border-slate-200 bg-white p-1 shadow-sm"
        role="tablist"
        aria-label="Service region"
      >
        {items.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            role="tab"
            aria-selected={region === id}
            onClick={() => setRegion(id)}
            className={`relative flex items-center gap-2 rounded-md px-4 sm:px-6 py-2.5 text-sm font-semibold transition-all duration-300 ${
              region === id ? 'bg-slate-900 text-white shadow' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {region === id && <span className={`absolute inset-x-4 bottom-1 h-0.5 rounded ${active.tone}`} aria-hidden="true" />}
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>
      <div
        key={region}
        role="tabpanel"
        className="rounded-xl border border-slate-200 bg-white p-6 lg:p-8 shadow-sm animate-[fadeUp_0.45s_ease]"
      >
        <p className="mono-label text-slate-500 mb-3">{region === 'india' ? 'India service scope' : 'United States service scope'}</p>
        <p className="text-slate-700 leading-relaxed">{REGION_DISCLOSURE[region === 'india' ? 'india' : 'unitedStates']}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {(region === 'india'
            ? ['On-site engineering visits', 'Business hub coverage', 'Remote configuration', 'Structured cabling supervision']
            : ['Remote architecture & review', 'Guided configuration', 'Vetted field partner coordination', 'Scalable US field capability']
          ).map((tag) => (
            <span key={tag} className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700">
              <Check className="w-3.5 h-3.5 text-teal2-600" />
              {tag}
            </span>
          ))}
        </div>
      </div>
      <style>{`@keyframes fadeUp { from { opacity: 0; transform: translateY(10px);} to { opacity: 1; transform: translateY(0);} }`}</style>
    </div>
  );
}

export function CTASection({ image = IMAGES.engineerLaptop }: { image?: string }) {
  return (
    <ScrollReveal>
      <section className="relative bg-slate-900 overflow-hidden" data-reveal>
        <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" aria-hidden="true" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-slate-900/60" aria-hidden="true" />
        <div className="section-pad relative py-16 lg:py-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div className="max-w-2xl">
            <p className="mono-label text-teal2-400 mb-3">Business Enquiry</p>
            <h2 className="text-2xl lg:text-3xl font-bold text-white tracking-tight leading-snug">
              Tell us what your workplace infrastructure needs to do
            </h2>
            <p className="mt-3 text-slate-300 leading-relaxed">
              Submit a structured B2B enquiry and our engineering team responds with a scoping conversation — not a sales
              script.
            </p>
          </div>
          <Link
            to="/enquiry"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-cobalt-600 px-7 py-3.5 text-sm font-semibold text-white hover:bg-cobalt-500 transition-colors shadow-lg shadow-cobalt-900/40 shrink-0"
          >
            Submit a Business Enquiry
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </ScrollReveal>
  );
}

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  location: string;
  region: 'India' | 'United States';
  mode: string;
  problem: string;
  quote: string;
};

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 lg:p-7 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 h-full">
      <Quote className="w-6 h-6 text-cobalt-600 mb-4" aria-hidden="true" />
      <blockquote className="text-slate-700 leading-relaxed text-[15px] flex-1">{t.quote}</blockquote>
      <figcaption className="mt-6 pt-5 border-t border-slate-100 space-y-3">
        <div>
          <p className="font-semibold text-slate-900 text-sm">{t.name}</p>
          <p className="text-xs text-slate-500 mt-0.5">
            {t.role}, {t.company} — {t.location}
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <span className="inline-flex items-center gap-1 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-medium text-white">
            <MapPin className="w-3 h-3" />
            {t.region}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-cobalt-50 border border-cobalt-100 px-2.5 py-1 text-[11px] font-medium text-cobalt-700">
            {t.mode}
          </span>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          <span className="mono-label text-slate-400 block mb-1">Problem solved</span>
          {t.problem}
        </p>
      </figcaption>
    </figure>
  );
}
