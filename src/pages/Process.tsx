import { ClipboardList, Search, Settings2, FileCheck2, MonitorSmartphone, Wrench, ShieldCheck, FileText } from 'lucide-react';
import { PageHero, CTASection } from '@/components/sections';
import { ScrollReveal, StepProgress } from '@/components/motion';
import { IMAGES } from '@/data/site';

const STEPS = [
  {
    icon: ClipboardList,
    phase: 'Phase 1',
    title: 'Scope Intake',
    summary:
      'A structured conversation and written scope: systems in play, sites involved, constraints, and the delivery model for your region. Output is a written statement of work with phases, deliverables and change-control terms.',
    details: [
      'Structured intake covering systems, sites and business constraints',
      'Region and service mode confirmed: India on-site, remote, or US remote + field partner',
      'Written SOW with phase-level deliverables — no open-ended engagements',
    ],
  },
  {
    icon: Search,
    phase: 'Phase 2',
    title: 'Authorised Remote / On-Site Review',
    summary:
      'We review the existing environment only after written authorisation, either remotely (both regions) or on-site (India). Findings are documented against a baseline before anything is proposed.',
    details: [
      'Written authorisation defines systems, purpose, window and named engineers',
      'Remote review for US engagements; on-site survey available across India',
      'Documented findings: topology, device inventory, configuration baseline, risks',
    ],
  },
  {
    icon: Settings2,
    phase: 'Phase 3',
    title: 'Change-Controlled Execution',
    summary:
      'Configuration and deployment happen inside agreed maintenance windows with recorded rollback points. Nothing changes in your production environment outside an approved change.',
    details: [
      'Agreed maintenance windows; rollback points recorded before every change',
      'India: on-site execution and cabling supervision by our engineers',
      'US: remote configuration by our team; vetted field partners for physical hands, named in the SOW',
    ],
  },
  {
    icon: FileCheck2,
    phase: 'Phase 4',
    title: 'Handover & Documentation',
    summary:
      'You receive documentation built to be read by auditors, insurers and future IT staff: final topology, configuration records, asset registers, session logs and maintenance guidance.',
    details: [
      'Final network map, asset register and configuration records',
      'Remote session logs and change history',
      'Maintenance calendar and a walkthrough session with your team',
    ],
  },
];

const BOUNDARIES = [
  {
    icon: MonitorSmartphone,
    title: 'What we do remotely',
    tone: 'cobalt' as const,
    items: [
      'Network architecture, VLAN and IP planning',
      'Switch, firewall and Wi-Fi configuration (with authorised access)',
      'Print fleet architecture, queue and driver standards, secure release setup',
      'Camera system design, NVR configuration and retention policy',
      'Documentation, test evidence and handover walkthroughs',
    ],
  },
  {
    icon: Wrench,
    title: 'What needs physical hands',
    tone: 'teal' as const,
    items: [
      'Structured cabling runs, termination and labelling',
      'Rack mounting, equipment installation and power work',
      'Camera mounting, positioning and on-site aiming',
      'Physical surveys of premises we have not visited',
    ],
  },
];

export default function Process() {
  StepProgress();
  return (
    <>
      <PageHero
        kicker="Review Process"
        title="A four-phase engagement flow, engineered for accountability"
        intro="Business infrastructure work fails when scope drifts and changes go unrecorded. Our process prevents both — and states plainly, at every phase, what is done remotely and what needs physical hands."
        image={IMAGES.engineerDatacenter}
      />

      <section className="section-pad py-16 lg:py-24">
        <div className="grid lg:grid-cols-[280px_1fr] gap-12">
          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-1 border-l border-slate-200">
              {STEPS.map((s, i) => (
                <a
                  key={s.title}
                  href={`#step-${i + 1}`}
                  className="block border-l-2 -ml-px border-transparent pl-4 py-2 text-sm text-slate-500 hover:text-slate-900 hover:border-cobalt-500 transition-colors"
                >
                  <span className="mono-label block text-slate-400">{s.phase}</span>
                  {s.title}
                </a>
              ))}
            </div>
          </aside>

          <div className="space-y-6">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              return (
                <article
                  key={s.title}
                  id={`step-${i + 1}`}
                  data-step
                  className="data-[active=true]:border-cobalt-300 data-[active=true]:shadow-lg rounded-2xl border border-slate-200 bg-white p-7 lg:p-9 shadow-sm transition-all duration-500 scroll-mt-24"
                >
                  <div className="flex items-start gap-5">
                    <span className="grid place-items-center w-12 h-12 rounded-xl bg-slate-900 text-white shrink-0">
                      <Icon className="w-5 h-5" />
                    </span>
                    <div>
                      <p className="mono-label text-cobalt-600">{s.phase}</p>
                      <h2 className="text-xl lg:text-2xl font-bold text-slate-900 mt-1">{s.title}</h2>
                    </div>
                  </div>
                  <p className="mt-5 text-slate-700 leading-relaxed">{s.summary}</p>
                  <ul className="mt-5 grid sm:grid-cols-1 gap-2.5">
                    {s.details.map((d) => (
                      <li key={d} className="flex gap-2.5 text-sm text-slate-600 leading-relaxed">
                        <ShieldCheck className="w-4 h-4 text-teal2-600 shrink-0 mt-0.5" aria-hidden="true" />
                        {d}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ScrollReveal>
        <section className="section-pad py-16 lg:py-24 bg-white border-y border-slate-200">
          <div className="max-w-3xl" data-reveal>
            <p className="mono-label text-cobalt-600 mb-3">Scope Boundaries</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Remote vs. physical: where the line sits
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              We say exactly which work is performed remotely and which requires physical presence — India engagements get
              our own engineers on site; US engagements get remote delivery plus named, vetted field partners where
              physical work is unavoidable.
            </p>
          </div>
          <div className="mt-10 grid lg:grid-cols-2 gap-6">
            {BOUNDARIES.map((b) => {
              const Icon = b.icon;
              return (
                <article key={b.title} data-reveal className="rounded-2xl border border-slate-200 bg-slate-50 p-7 lg:p-9 shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <span className={`grid place-items-center w-11 h-11 rounded-lg text-white ${b.tone === 'teal' ? 'bg-teal2-600' : 'bg-cobalt-600'}`}>
                      <Icon className="w-5 h-5" />
                    </span>
                    <h3 className="font-bold text-slate-900 text-lg">{b.title}</h3>
                  </div>
                  <ul className="space-y-3">
                    {b.items.map((item) => (
                      <li key={item} className="flex gap-2.5 text-sm text-slate-700 leading-relaxed">
                        <FileText className={`w-4 h-4 shrink-0 mt-0.5 ${b.tone === 'teal' ? 'text-teal2-600' : 'text-cobalt-600'}`} aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
          <div className="mt-8 rounded-xl border border-cobalt-200 bg-cobalt-50 p-6" data-reveal>
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong className="font-semibold text-slate-900">United States note:</strong> remote review, architecture and
              guided configuration are delivered by our India engineering team. Physical cabling, mounting and hands-on
              hardware tasks are coordinated with vetted local US third-party field technicians, engaged per project and
              named in your statement of work before any site visit.
            </p>
          </div>
        </section>
      </ScrollReveal>

      <CTASection image={IMAGES.engineerScrewdriver} />
    </>
  );
}
