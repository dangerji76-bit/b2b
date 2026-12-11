import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Loader2, Building2, Mail, MapPin, Wrench, Layers, FileText, ShieldCheck, Download } from 'lucide-react';
import { PageHero } from '@/components/sections';
import { ScrollReveal } from '@/components/motion';
import { IMAGES } from '@/data/site';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

type FormState = {
  company_name: string;
  work_email: string;
  region: '' | 'india' | 'united_states';
  service_mode: '' | 'remote' | 'india_onsite' | 'us_remote_field_partner';
  affected_system: '' | 'network' | 'printers' | 'cameras' | 'other';
  scope_notes: string;
  consent_contact: boolean;
  consent_privacy: boolean;
};

const INITIAL: FormState = {
  company_name: '',
  work_email: '',
  region: '',
  service_mode: '',
  affected_system: '',
  scope_notes: '',
  consent_contact: false,
  consent_privacy: false,
};

const inputClass =
  'w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-cobalt-500 focus:outline-none focus:ring-2 focus:ring-cobalt-100 transition';

export default function Enquiry() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [touched, setTouched] = useState(false);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((f) => ({ ...f, [key]: value }));

  const valid =
    form.company_name.trim().length > 1 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.work_email) &&
    form.region !== '' &&
    form.service_mode !== '' &&
    form.affected_system !== '' &&
    form.consent_contact &&
    form.consent_privacy;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    setStatus('submitting');
    setErrorMessage('');
    if (!supabase) {
      setStatus('error');
      setErrorMessage(
        isSupabaseConfigured
          ? 'Your enquiry could not be submitted right now. Please try again later.'
          : 'Enquiry submission is not connected yet. Please review our delivery models below or contact us once the service is fully connected.'
      );
      return;
    }
    const { error } = await supabase.from('enquiry_submissions').insert({
      company_name: form.company_name.trim(),
      work_email: form.work_email.trim(),
      region: form.region,
      service_mode: form.service_mode,
      affected_system: form.affected_system,
      scope_notes: form.scope_notes.trim() || null,
      consent_contact: form.consent_contact,
      consent_privacy: form.consent_privacy,
    });
    if (error) {
      setStatus('error');
      setErrorMessage('Your enquiry could not be submitted right now. Please try again, or use the compliance contact on our Policy Library page.');
      return;
    }
    setStatus('success');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <>
      <PageHero
        kicker="Business Enquiry"
        title="Submit a structured B2B enquiry"
        intro="Complete the intake below and our engineering team responds with a scoping conversation. This form is for businesses only — we do not provide consumer technical support."
        image={IMAGES.officeNight}
      />

      <section className="section-pad py-14 lg:py-20">
        <div className="grid lg:grid-cols-[1fr_380px] gap-10 items-start">
          {status === 'success' ? (
            <div className="rounded-2xl border border-teal2-200 bg-teal2-50 p-10 text-center" role="status">
              <CheckCircle2 className="w-14 h-14 text-teal2-600 mx-auto" aria-hidden="true" />
              <h2 className="mt-5 text-2xl font-bold text-slate-900">Enquiry received</h2>
              <p className="mt-3 text-slate-700 leading-relaxed max-w-md mx-auto">
                Thank you. Your enquiry has been logged and routed to our engineering team. We respond to business
                enquiries within one business day, with a scoping conversation — not a sales script.
              </p>
              <div className="mt-7 flex flex-wrap justify-center gap-3">
                <Link to="/guides" className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-cobalt-700 transition-colors">
                  Browse Field Guides
                </Link>
                <Link to="/policies" className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:border-slate-400 transition-colors">
                  Read Our Policies
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-slate-200 bg-white p-7 lg:p-9 shadow-sm space-y-7" aria-label="Business enquiry form">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="company_name" className="mono-label text-slate-600 block mb-2">
                    <Building2 className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" aria-hidden="true" />
                    Company name *
                  </label>
                  <input
                    id="company_name"
                    type="text"
                    required
                    value={form.company_name}
                    onChange={(e) => set('company_name', e.target.value)}
                    placeholder="Your registered business name"
                    className={inputClass}
                    aria-invalid={touched && form.company_name.trim().length <= 1}
                  />
                </div>
                <div>
                  <label htmlFor="work_email" className="mono-label text-slate-600 block mb-2">
                    <Mail className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" aria-hidden="true" />
                    Work email *
                  </label>
                  <input
                    id="work_email"
                    type="email"
                    required
                    value={form.work_email}
                    onChange={(e) => set('work_email', e.target.value)}
                    placeholder="you@company.com"
                    className={inputClass}
                    aria-invalid={touched && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.work_email)}
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="region" className="mono-label text-slate-600 block mb-2">
                    <MapPin className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" aria-hidden="true" />
                    Region *
                  </label>
                  <select id="region" required value={form.region} onChange={(e) => set('region', e.target.value as FormState['region'])} className={inputClass} aria-invalid={touched && !form.region}>
                    <option value="" disabled>
                      Select region
                    </option>
                    <option value="india">India</option>
                    <option value="united_states">United States</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="service_mode" className="mono-label text-slate-600 block mb-2">
                    <Wrench className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" aria-hidden="true" />
                    Service mode *
                  </label>
                  <select id="service_mode" required value={form.service_mode} onChange={(e) => set('service_mode', e.target.value as FormState['service_mode'])} className={inputClass} aria-invalid={touched && !form.service_mode}>
                    <option value="" disabled>
                      Select service mode
                    </option>
                    <option value="remote">Remote (either region)</option>
                    <option value="india_onsite">India On-Site Visit</option>
                    <option value="us_remote_field_partner">US Remote + Field Partner</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="affected_system" className="mono-label text-slate-600 block mb-2">
                  <Layers className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" aria-hidden="true" />
                  Affected system *
                </label>
                <select id="affected_system" required value={form.affected_system} onChange={(e) => set('affected_system', e.target.value as FormState['affected_system'])} className={inputClass} aria-invalid={touched && !form.affected_system}>
                  <option value="" disabled>
                    Select affected system
                  </option>
                  <option value="network">Office Network</option>
                  <option value="printers">Business Print Fleet</option>
                  <option value="cameras">Commercial Camera / PoE System</option>
                  <option value="other">Other / Multiple Systems</option>
                </select>
              </div>

              <div>
                <label htmlFor="scope_notes" className="mono-label text-slate-600 block mb-2">
                  <FileText className="w-3.5 h-3.5 inline mr-1.5 -mt-0.5" aria-hidden="true" />
                  Scope notes
                </label>
                <textarea
                  id="scope_notes"
                  rows={5}
                  value={form.scope_notes}
                  onChange={(e) => set('scope_notes', e.target.value)}
                  placeholder="Briefly describe your site(s), the systems involved, approximate user or device counts, and what the infrastructure needs to support."
                  className={inputClass}
                />
                <p className="mt-2 text-xs text-slate-500">
                  Please do not include passwords, credentials or confidential documents in this form.
                </p>
              </div>

              <fieldset className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-5">
                <legend className="mono-label text-slate-600 px-2">Consent *</legend>
                <label className="flex gap-3 text-sm text-slate-700 leading-relaxed cursor-pointer">
                  <input type="checkbox" checked={form.consent_contact} onChange={(e) => set('consent_contact', e.target.checked)} className="mt-1 w-4 h-4 accent-cobalt-600 shrink-0" required />
                  <span>
                    I am an authorised representative of the business named above and consent to Easy IT Setup contacting
                    me about this enquiry. (Required)
                  </span>
                </label>
                <label className="flex gap-3 text-sm text-slate-700 leading-relaxed cursor-pointer">
                  <input type="checkbox" checked={form.consent_privacy} onChange={(e) => set('consent_privacy', e.target.checked)} className="mt-1 w-4 h-4 accent-cobalt-600 shrink-0" required />
                  <span>
                    I have read and accept the{' '}
                    <Link to="/policies/privacy-policy" className="text-cobalt-700 font-medium underline underline-offset-2">
                      Privacy Policy
                    </Link>{' '}
                    and understand how this enquiry will be processed. (Required)
                  </span>
                </label>
              </fieldset>

              {touched && !valid && status !== 'submitting' && (
                <p className="flex items-start gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-3.5" role="alert">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  Please complete all required fields and both consent checkboxes before submitting.
                </p>
              )}

              {status === 'error' && (
                <p className="flex items-start gap-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg p-3.5" role="alert">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  {errorMessage}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white hover:bg-cobalt-700 transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    Submitting…
                  </>
                ) : (
                  'Submit Business Enquiry'
                )}
              </button>
            </form>
          )}

          <aside className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="mono-label text-slate-500 mb-4">What happens next</p>
              <ol className="space-y-4 text-sm text-slate-700">
                {[
                  'Your enquiry is routed to the engineering team for your region and system.',
                  'We reply within one business day with questions or a proposed scoping call.',
                  'You receive a written statement of work before any engagement begins.',
                ].map((s, i) => (
                  <li key={i} className="flex gap-3">
                    <span className="grid place-items-center w-6 h-6 rounded-full bg-cobalt-50 border border-cobalt-200 text-cobalt-700 text-xs font-bold shrink-0">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <p className="mono-label text-slate-500 mb-3">Delivery models</p>
              <ul className="space-y-3 text-sm text-slate-700 leading-relaxed">
                <li className="flex gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-teal2-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold">India:</strong> on-site engineering visits across business hubs plus
                    remote configuration.
                  </span>
                </li>
                <li className="flex gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-cobalt-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold">United States:</strong> remote review, architecture and guided
                    configuration by our India engineering team, with vetted local field partner coordination for
                    physical tasks when needed.
                  </span>
                </li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="mono-label text-slate-500 mb-3">Website source</p>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Download the complete website source code as a package — useful for your own records or hosting
                elsewhere.
              </p>
              <a
                href="/easyitsetup-website.tar.gz"
                download
                className="inline-flex items-center justify-center gap-2 w-full rounded-lg border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-800 hover:border-cobalt-400 hover:text-cobalt-700 transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Download Website Code
              </a>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <p className="mono-label text-slate-500 mb-3">Not consumer support</p>
              <p className="text-sm text-slate-600 leading-relaxed">
                We do not fix personal computers, remove viruses or support home devices. If your need is a single
                workstation or home device, a consumer IT service is the right fit — see our{' '}
                <Link to="/guides" className="text-cobalt-700 font-medium underline underline-offset-2">
                  scope triage guidance
                </Link>
                .
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
