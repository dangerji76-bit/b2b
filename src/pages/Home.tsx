import { useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  Network,
  Printer,
  Camera,
  MapPin,
  Building2,
  Check,
  ArrowRight,
  Plane,
  MonitorSmartphone,
  FileText,
  ShieldCheck,
} from 'lucide-react';
import NetworkCanvas from '@/components/NetworkCanvas';
import { HeroEntrance, ScrollReveal } from '@/components/motion';
import { RegionToggle, CTASection, TestimonialCard, type Testimonial } from '@/components/sections';
import { FaqAccordion } from '@/components/Faq';
import { IMAGES } from '@/data/site';

const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Ramesh Iyer',
    role: 'Operations Director',
    company: 'Meridian Textiles Pvt Ltd',
    location: 'Coimbatore, Tamil Nadu',
    region: 'India',
    mode: 'India On-Site + Remote',
    problem:
      'Flat network across three production floors with no segmentation between office staff and machine terminals; outages were routine during audit season.',
    quote:
      'Easy IT Setup surveyed both floors in person, redesigned the network with proper VLAN separation, and handed us documentation our auditors actually accepted. The engineers showed up on schedule and the change windows were honoured exactly as agreed.',
  },
  {
    name: 'Priya Deshmukh',
    role: 'Practice Manager',
    company: 'Vaze & Rao Legal LLP',
    location: 'Pune, Maharashtra',
    region: 'India',
    mode: 'India On-Site',
    problem:
      'Twelve-device mixed print fleet with open-tray printing of client documents and no scan workflow — a confidentiality problem for a law practice.',
    quote:
      'They configured secure print release for every device and built scan-to-folder workflows our assistants picked up in a day. Confidential documents no longer sit in output trays. Professional from scope call to handover.',
  },
  {
    name: 'Daniel Whitmore',
    role: 'Facilities & IT Manager',
    company: 'Cascade Fulfilment Co.',
    location: 'Columbus, Ohio',
    region: 'United States',
    mode: 'US Remote + Field Partner',
    problem:
      'Warehouse office expansion needed 14 PoE cameras and a segmented camera network; no local IT staff on payroll.',
    quote:
      'Everything was designed and configured remotely by their India team, and they coordinated a licensed local technician for the camera mounting and cabling. We knew exactly who was coming on site and why. The NVR retention policy is documented and our insurer accepted it.',
  },
  {
    name: 'Ananya Krishnan',
    role: 'COO',
    company: 'Sahaya Logistics Pvt Ltd',
    location: 'Chennai, Tamil Nadu',
    region: 'India',
    mode: 'India On-Site + Remote',
    problem:
      'Two offices, one comms closet that had grown organically for six years, and no idea what was connected where.',
    quote:
      'The comms room rebuild was done over a weekend with zero surprise downtime. We finally have a network map, an asset register, and a maintenance calendar we can hand to any auditor or new IT hire.',
  },
  {
    name: 'Michael Torres',
    role: 'Managing Partner',
    company: 'Torres & Hale Accounting Group',
    location: 'Phoenix, Arizona',
    region: 'United States',
    mode: 'US Remote',
    problem:
      'Tax-season printer queue failures across a 20-device fleet; firmware was unmanaged and staff workarounds were creating security exposure.',
    quote:
      'They reviewed our entire print architecture remotely, staged firmware updates so tax season was never touched, and documented every queue. Guided configuration sessions with our office manager were clear and never condescending.',
  },
  {
    name: 'Vikram Bhatia',
    role: 'Head of Administration',
    company: 'Northgate Business Centres',
    location: 'Gurugram, Haryana',
    region: 'India',
    mode: 'India On-Site',
    problem:
      'Serviced-office property needed a repeatable network and camera standard across four floors of tenant fit-outs.',
    quote:
      'A standard we can now apply floor by floor: cabling spec, switch config, camera coverage and tenant isolation. Their independent status mattered to us — no brand agenda, just engineering advice we could act on.',
  },
];

const SYSTEMS = [
  {
    icon: Network,
    title: 'Office Networks',
    tagline: 'Architecture, cabling standards & segmentation',
    points: [
      'VLAN design and IP plans for 10–250 seat offices',
      'Structured cabling standards and patching discipline',
      'Managed switching, Wi-Fi architecture and firewall baselines',
      'Comms room and rack standards for commercial premises',
    ],
    image: IMAGES.patchPanel,
    to: '/guides?category=Office%20Networks',
  },
  {
    icon: Printer,
    title: 'Business Printers',
    tagline: 'Fleet planning, secure release & scan workflows',
    points: [
      'Fleet assessment by device class and department volume',
      'Network deployment, queue design and driver standards',
      'Secure pull printing and authenticated scan workflows',
      'Cost allocation and end-of-life data sanitisation',
    ],
    image: IMAGES.printerTouch,
    to: '/guides?category=Business%20Printers',
  },
  {
    icon: Camera,
    title: 'Commercial Cameras',
    tagline: 'PoE deployment, segmentation & retention policy',
    points: [
      'Coverage planning for entrances, perimeters and high-value zones',
      'PoE budgeting, cabling standards and surge protection',
      'Camera VLAN isolation and controlled NVR access paths',
      'Retention policy, export procedures and health checks',
    ],
    image: IMAGES.camerasPole,
    to: '/guides?category=Commercial%20Cameras',
  },
];

const DELIVERY = [
  {
    icon: MapPin,
    region: 'India',
    title: 'On-site engineering + remote configuration',
    tone: 'teal' as const,
    rows: [
      { k: 'Physical visits', v: 'Yes — engineering teams travel to your premises across business hubs' },
      { k: 'Survey & cabling supervision', v: 'On-site, by our own engineers' },
      { k: 'Configuration & documentation', v: 'Remote, from our India engineering hub' },
      { k: 'Field partners', v: 'Not required — we attend in person' },
    ],
    image: IMAGES.engineerCables,
  },
  {
    icon: Building2,
    region: 'United States',
    title: 'Remote delivery from India + vetted field partners',
    tone: 'cobalt' as const,
    rows: [
      { k: 'Physical visits', v: 'No — delivery is remote by our India engineering team' },
      { k: 'Review, architecture & guided configuration', v: 'Remote, scheduled across US business hours' },
      { k: 'Physical cabling, mounting, hands-on hardware', v: 'Coordinated vetted local US third-party field technicians, engaged per project (scalable capability)' },
      { k: 'Who is on site', v: 'Named in the statement of work before any visit — never a surprise' },
    ],
    image: IMAGES.skyscrapers,
  },
];

export default function Home() {
  const heroRef = useRef<HTMLElement>(null);
  HeroEntrance({ scope: heroRef });

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section ref={heroRef} className="relative bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(2,132,199,0.25),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(13,148,136,0.18),transparent_50%)]" aria-hidden="true" />
        <NetworkCanvas className="absolute inset-0 lg:left-[45%]" />
        <div className="section-pad relative py-16 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-xl space-y-7">
            <p data-hero className="mono-label text-teal2-400">
              Independent B2B Consultancy · India & United States
            </p>
            <h1 data-hero className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-white tracking-tight leading-[1.1]">
              Workplace infrastructure, engineered for business
            </h1>
            <p data-hero className="text-lg text-slate-300 leading-relaxed">
              Office network architecture, business print fleet configuration and commercial camera/PoE deployment. On-site
              engineering across India. Remote architecture and guided configuration for the United States.
            </p>
            <div data-hero className="flex flex-wrap gap-3">
              <Link
                to="/enquiry"
                className="inline-flex items-center gap-2 rounded-lg bg-cobalt-600 px-6 py-3 text-sm font-semibold text-white hover:bg-cobalt-500 transition-colors shadow-lg shadow-cobalt-900/40"
              >
                Submit a Business Enquiry
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/process"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-600 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800 hover:border-slate-500 transition-colors"
              >
                How We Work
              </Link>
            </div>
            <div data-hero className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-teal2-400" />
                B2B only — no consumer tech support
              </span>
              <span className="inline-flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-teal2-400" />
                15-policy compliance library
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Plane className="w-4 h-4 text-teal2-400" />
                India on-site · US remote
              </span>
            </div>
          </div>
          <div data-hero className="hidden lg:block" aria-hidden="true" />
        </div>
        <div className="section-pad relative pb-6" aria-hidden="true" />
      </section>

      {/* ---------- DUAL REGION DELIVERY ---------- */}
      <ScrollReveal>
        <section className="section-pad py-16 lg:py-24 bg-slate-50">
          <div className="max-w-3xl" data-reveal>
            <p className="mono-label text-cobalt-600 mb-3">Dual-Region Delivery</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              One consultancy, two delivery models, stated plainly
            </h2>
            <p className="mt-4 text-slate-600 leading-relaxed">
              We describe our service delivery exactly as it is — because ambiguity about who is on site, and from where,
              is the fastest way to lose a business client's trust.
            </p>
          </div>
          <div className="mt-10 grid lg:grid-cols-2 gap-6" data-reveal>
            {DELIVERY.map((d) => {
              const Icon = d.icon;
              return (
                <article key={d.region} className="group rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden hover:shadow-lg transition-shadow duration-300">
                  <div className="relative h-44 overflow-hidden">
                    <img
                      src={d.image}
                      alt={`${d.region} service delivery`}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-slate-900/10" aria-hidden="true" />
                    <div className="absolute bottom-4 left-5 right-5 flex items-center gap-3">
                      <span className={`grid place-items-center w-10 h-10 rounded-lg text-white shrink-0 ${d.tone === 'teal' ? 'bg-teal2-600' : 'bg-cobalt-600'}`}>
                        <Icon className="w-5 h-5" />
                      </span>
                      <div>
                        <p className="mono-label text-teal2-300">{d.region}</p>
                        <p className="font-semibold text-white text-sm">{d.title}</p>
                      </div>
                    </div>
                  </div>
                  <dl className="divide-y divide-slate-100">
                    {d.rows.map((r) => (
                      <div key={r.k} className="px-5 lg:px-6 py-3.5 grid sm:grid-cols-[180px_1fr] gap-1 sm:gap-4">
                        <dt className="text-xs font-semibold text-slate-500 pt-0.5">{r.k}</dt>
                        <dd className="text-sm text-slate-700 leading-relaxed">{r.v}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              );
            })}
          </div>
          <div className="mt-8" data-reveal>
            <RegionToggle />
          </div>
        </section>
      </ScrollReveal>

      {/* ---------- CORE SYSTEMS ---------- */}
      <ScrollReveal>
        <section className="section-pad py-16 lg:py-24 bg-white border-y border-slate-200">
          <div className="max-w-3xl" data-reveal>
            <p className="mono-label text-cobalt-600 mb-3">Core B2B Systems</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              Three systems. Engineered as one workplace.
            </h2>
          </div>
          <div className="mt-10 grid md:grid-cols-3 gap-6">
            {SYSTEMS.map((s) => {
              const Icon = s.icon;
              return (
                <article key={s.title} data-reveal className="group flex flex-col rounded-2xl border border-slate-200 bg-slate-50 overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                  <div className="relative h-40 overflow-hidden">
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent" aria-hidden="true" />
                    <span className="absolute bottom-4 left-4 grid place-items-center w-10 h-10 rounded-lg bg-white/95 text-cobalt-700 shadow">
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="font-bold text-slate-900">{s.title}</h3>
                    <p className="mono-label text-slate-500 mt-1.5 mb-4">{s.tagline}</p>
                    <ul className="space-y-2.5 text-sm text-slate-700 flex-1">
                      {s.points.map((p) => (
                        <li key={p} className="flex gap-2.5 leading-relaxed">
                          <Check className="w-4 h-4 text-teal2-600 shrink-0 mt-0.5" aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to={s.to}
                      className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt-700 hover:text-cobalt-600"
                    >
                      Explore guides
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </ScrollReveal>

      {/* ---------- PROCESS TEASER ---------- */}
      <ScrollReveal>
        <section className="section-pad py-16 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            <div data-reveal>
              <p className="mono-label text-cobalt-600 mb-3">Engagement Discipline</p>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
                Change-controlled execution, documented handover
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Every engagement follows the same four-phase flow: scope intake, authorised remote or on-site review,
                change-controlled execution, and handover with documentation your auditors can read.
              </p>
              <div className="mt-6 space-y-3 text-sm text-slate-700">
                <p className="flex gap-2.5">
                  <MonitorSmartphone className="w-4 h-4 text-cobalt-600 shrink-0 mt-0.5" aria-hidden="true" />
                  Clear remote vs. physical hands-on scope boundaries, written into every statement of work.
                </p>
                <p className="flex gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-cobalt-600 shrink-0 mt-0.5" aria-hidden="true" />
                  Written authorisation before any access — no exceptions.
                </p>
              </div>
              <Link
                to="/process"
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white hover:bg-cobalt-700 transition-colors"
              >
                See the Review Process
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div data-reveal className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-lg">
              <img src={IMAGES.engineerServer} alt="Engineer reviewing infrastructure in a server room" className="w-full h-full object-cover aspect-[4/3]" loading="lazy" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-900/85 to-transparent p-5" aria-hidden="true">
                <p className="text-white text-sm font-medium">Every phase documented. Every change authorised.</p>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* ---------- TESTIMONIALS ---------- */}
      <ScrollReveal>
        <section className="section-pad py-16 lg:py-24 bg-slate-100 border-y border-slate-200">
          <div className="max-w-3xl" data-reveal>
            <p className="mono-label text-cobalt-600 mb-3">Client Results</p>
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
              What B2B clients solved, and how it was delivered
            </h2>
          </div>
          <div className="mt-10 grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} data-reveal className="h-full">
                <TestimonialCard t={t} />
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* ---------- FAQ ---------- */}
      <FaqAccordion />

      <CTASection image={IMAGES.officeGlass} />
    </>
  );
}
