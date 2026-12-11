import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ScrollReveal } from '@/components/motion';

export type FaqItem = {
  question: string;
  answer: string;
  category: 'Remote Delivery' | 'SLA & Engagement' | 'Security & Compliance';
};

export const FAQS: FaqItem[] = [
  {
    category: 'Remote Delivery',
    question: 'How does remote delivery work for United States clients?',
    answer:
      'All US engagements are delivered remotely by our India engineering team: review, architecture and guided configuration happen over scheduled sessions aligned to US business hours, with screen shares and documented runbooks your team follows alongside us. We do not operate a US office. Where a project needs physical hands — running cable, mounting equipment, racking hardware — we coordinate vetted local US third-party field technicians, named in your statement of work before any visit is scheduled.',
  },
  {
    category: 'Remote Delivery',
    question: 'Will you connect to our systems without permission?',
    answer:
      'Never. Every remote session requires prior written authorisation from a person with authority over the systems in scope. The authorisation names the systems, the purpose, the time window and the engineer who may connect. We do not install persistent remote-control software, we do not retain elevated credentials after a window closes, and every session is logged and provided to you at handover. This is formalised in our Remote Access Authorisation policy.',
  },
  {
    category: 'Remote Delivery',
    question: 'What if we are in India — do you visit our premises?',
    answer:
      'Yes. India engagements combine on-site physical engineering visits across major business hubs with remote configuration. Our own engineers attend surveys, cabling supervision, equipment mounting and commissioning. There is no field-partner layer in India — the engineers who scope your project are the ones who show up.',
  },
  {
    category: 'SLA & Engagement',
    question: 'What response times do you commit to?',
    answer:
      'Business enquiries receive a response within one business day. During an active engagement, your named engineering contact responds within four business hours for questions on the contracted scope. Scheduled maintenance and configuration windows are agreed in the statement of work and honoured without exception. We are an infrastructure project consultancy — we plan and execute change-controlled work rather than selling reactive break-fix support, which is why our commitments are built around engagement phases.',
  },
  {
    category: 'SLA & Engagement',
    question: 'How is a project scoped and priced?',
    answer:
      'Every engagement follows the same four-phase flow: scope intake, authorised remote or on-site review, change-controlled execution, and handover with documentation. You receive a written, itemised statement of work — quoted by phase — before any work begins. Work outside the approved scope always goes through a written change request first, so there are no surprise invoices.',
  },
  {
    category: 'SLA & Engagement',
    question: 'Can we reschedule or cancel a scheduled visit or phase?',
    answer:
      'Yes. India on-site visits can be rescheduled at no charge with at least 48 hours\u2019 notice. Engagements can be cancelled in writing before a phase begins at no cost for that phase; once a phase has started, only the time and expenses actually incurred are invoiced. The full conditions — including field partner windows for US physical work — are published in our Payment, Cancellation & Refund Policy.',
  },
  {
    category: 'Security & Compliance',
    question: 'Which data protection laws do you comply with?',
    answer:
      'Our privacy framework is aligned with the Digital Personal Data Protection Act, 2023 (India), the GDPR for engagements touching data of individuals in the EEA/UK, and the CCPA/CPRA for California business contacts. We practise data minimisation, apply security safeguards proportionate to the data, and publish our Privacy Policy, Data Processing Addendum and Privacy Requests Policy in full — no registration required.',
  },
  {
    category: 'Security & Compliance',
    question: 'Are you affiliated with the equipment brands you work with?',
    answer:
      'No. Easy IT Setup is an independent B2B service provider and is not affiliated with, endorsed by, or an authorised service centre for HP, Canon, Epson, Brother, Cisco, Ubiquiti, Hikvision, Dahua, Microsoft, or any OEM brand. We display no manufacturer logos anywhere on this site. Brand names appear only to describe categories of equipment our clients ask us to plan and configure, and our independence is structural: we are paid by our clients, not by manufacturers.',
  },
  {
    category: 'Security & Compliance',
    question: 'Who can see our enquiry and engagement data?',
    answer:
      'Enquiry submissions are private intake records — they are not publicly readable, and consent is enforced in the database itself, not just the form. During engagements, access to your systems and documentation is granted per authorisation with least privilege and time limits. Our subprocessors and any third-party field partners are disclosed in writing, and field partners never receive remote access to business systems — their scope is strictly the physical tasks in your statement of work.',
  },
];

const CATEGORY_TONE: Record<FaqItem['category'], string> = {
  'Remote Delivery': 'bg-cobalt-50 text-cobalt-700 border-cobalt-200',
  'SLA & Engagement': 'bg-teal2-50 text-teal2-700 border-teal2-200',
  'Security & Compliance': 'bg-slate-100 text-slate-700 border-slate-200',
};

export function FaqAccordion() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ScrollReveal>
      <section className="section-pad py-16 lg:py-24 bg-white border-y border-slate-200" aria-labelledby="faq-heading">
        <div className="max-w-3xl" data-reveal>
          <p className="mono-label text-cobalt-600 mb-3">Frequently Asked Questions</p>
          <h2 id="faq-heading" className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Answers on remote support, SLAs and security compliance
          </h2>
          <p className="mt-4 text-slate-600 leading-relaxed">
            The questions business clients ask most before an engagement — answered the way we answer them in a scoping
            call.
          </p>
        </div>

        <div className="mt-10 max-w-4xl space-y-3">
          {FAQS.map((faq, i) => {
            const isOpen = open === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;
            return (
              <article
                key={faq.question}
                data-reveal
                className={`rounded-xl border transition-all duration-300 ${
                  isOpen ? 'border-cobalt-300 bg-slate-50 shadow-sm' : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <button
                  id={buttonId}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="flex items-start gap-4">
                    <span className={`hidden sm:inline-block rounded-full border px-2.5 py-1 text-[11px] font-semibold shrink-0 mt-0.5 ${CATEGORY_TONE[faq.category]}`}>
                      {faq.category}
                    </span>
                    <span className="font-semibold text-slate-900 leading-snug">{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-cobalt-600' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-[15px] text-slate-700 leading-relaxed sm:pl-[13.5rem] sm:pr-10">{faq.answer}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </ScrollReveal>
  );
}
