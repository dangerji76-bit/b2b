export type Policy = {
  slug: string;
  title: string;
  category: 'Privacy & Data' | 'Legal' | 'Service & Delivery' | 'Transparency & Trust';
  updated: string;
  intro: string;
  sections: { heading: string; body: string[]; bullets?: string[] }[];
};

export const POLICIES: Policy[] = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    category: 'Privacy & Data',
    updated: '1 December 2026',
    intro:
      'This Privacy Policy explains how Easy IT Setup collects, uses and protects personal data in the course of delivering B2B workplace infrastructure consultancy to businesses in India and the United States. It is written to align with the Digital Personal Data Protection Act, 2023 (India), the General Data Protection Regulation (GDPR) where applicable to our engagements, and the California Consumer Privacy Act as amended by the CPRA (CCPA/CPRA) for US business contacts.',
    sections: [
      {
        heading: '1. Who we are',
        body: [
          'Easy IT Setup ("we", "us") is an independent B2B consultancy headquartered in India, providing office network architecture, business print fleet configuration and commercial camera/PoE deployment services. We are not affiliated with, endorsed by, or an authorised service centre for any equipment manufacturer.',
        ],
      },
      {
        heading: '2. Data we collect',
        body: ['We practise data minimisation. In the course of B2B engagements we may process:'],
        bullets: [
          'Business contact data: name, work email, company name, role, phone (where provided) — from enquiry forms, email or calls with business representatives',
          'Engagement data: scope notes, region, service mode and affected systems submitted through our enquiry form',
          'Technical data: where an engagement requires it, network topology documentation, device inventories and configuration baselines relating to your business infrastructure',
          'Communication records: correspondence relating to a quote, engagement or project',
          'Website usage data: basic, non-identifying analytics as described in our Cookie & Tracking Policy',
        ],
      },
      {
        heading: '3. Purposes and legal bases',
        body: [
          'We process business contact and engagement data to respond to enquiries (legitimate interest / pre-contractual steps), to perform contracted services (contract), to comply with legal obligations such as tax and records requirements (legal obligation), and — only with consent — to send service-related updates. We do not sell personal data, and we do not use business contact data for consumer marketing.',
        ],
      },
      {
        heading: '4. India — DPDP Act, 2023',
        body: [
          'For personal data processed under Indian law, we act as a Data Fiduciary. We collect personal data only for lawful and necessary purposes, provide notice at the time of collection, seek consent where required, and honour withdrawal of consent, access, correction and erasure requests as described in our Privacy Requests Policy. Data is protected with reasonable security safeguards as required by Section 8 of the Act.',
        ],
      },
      {
        heading: '5. European Economic Area — GDPR',
        body: [
          'Where engagements involve personal data of individuals in the EEA/UK, we act as processor or controller as applicable, rely on Article 6 legal bases (contract, legitimate interests, consent, legal obligation), apply Article 32 security measures, and honour data subject rights. Cross-border transfers from the EEA to India are supported by Standard Contractual Clauses or other valid transfer mechanisms, described further in our Data Processing Addendum.',
        ],
      },
      {
        heading: '6. California — CCPA/CPRA',
        body: [
          'We collect only business-purpose information from business contacts. We do not sell or share (as defined by the CCPA/CPRA) personal information, and we do not process sensitive personal information for behavioural purposes. California business representatives may exercise rights to know, delete, correct and limit via our Privacy Requests Policy.',
        ],
      },
      {
        heading: '7. Sharing and processors',
        body: [
          'We share engagement data only with processors and field partners strictly necessary to deliver a service, under written agreements. Subprocessors and vetted third-party field partners are listed in our Subprocessor & Third-Party Field Partner Disclosure. We do not disclose business data to equipment manufacturers on your behalf except where you have authorised it for warranty or supply purposes.',
        ],
      },
      {
        heading: '8. Security and retention',
        body: [
          'We apply encryption in transit, access controls on a need-to-know basis, and documented device handling standards — see our Security Practices. Engagement records are retained for the duration of the engagement plus the statutory period applicable to business records in India; surveillance designs and configuration documentation are retained per the terms of each engagement.',
        ],
      },
      {
        heading: '9. Your rights and contact',
        body: [
          'To exercise any right, or to ask a question about this policy, contact our privacy team through the Business Enquiry form marked "Privacy Request" or write to the contact address on our Compliance & Transparency page. Response timelines follow our Privacy Requests Policy. Where required, you may also lodge a complaint with your local supervisory authority.',
        ],
      },
    ],
  },
  {
    slug: 'cookie-and-tracking-policy',
    title: 'Cookie & Tracking Policy',
    category: 'Privacy & Data',
    updated: '1 December 2026',
    intro:
      'This policy explains how Easy IT Setup uses cookies and similar technologies on easyitsetup.com. We keep tracking to the minimum needed to operate and understand this website.',
    sections: [
      {
        heading: '1. Categories of cookies used',
        body: ['We use only two categories of cookies and storage:'],
        bullets: [
          'Strictly necessary: session and security tokens that keep the site and enquiry form working. These cannot be switched off.',
          'Analytics (aggregate): privacy-respecting, non-identifying measurement of page views and referral sources, used to improve content.',
        ],
      },
      {
        heading: '2. Cookies we do not use',
        body: ['We do not use advertising cookies, cross-site behavioural tracking pixels, social media trackers, fingerprinting, or data broker integrations. We do not build advertising profiles of visitors.'],
      },
      {
        heading: '3. Consent and control',
        body: [
          'For regions where analytics cookies require prior consent, we present a consent choice before non-essential cookies are set. You can change or withdraw your choice at any time via the cookie preference link in the footer, or delete cookies through your browser settings. Blocking strictly necessary cookies may prevent the enquiry form from working.',
        ],
      },
      {
        heading: '4. Third-party pages',
        body: [
          'This website embeds no third-party advertising frames. Photographs are served from a licensed stock photography provider which may log standard request data (IP address, user agent) for security and delivery purposes under its own privacy policy.',
        ],
      },
      {
        heading: '5. Questions',
        body: ['For questions about this policy, use the Business Enquiry form marked "Privacy Request". See also our Privacy Policy and Privacy Requests Policy.'],
      },
    ],
  },
  {
    slug: 'terms-and-conditions',
    title: 'Terms & Conditions',
    category: 'Legal',
    updated: '1 December 2026',
    intro:
      'These Terms & Conditions govern the use of the easyitsetup.com website. Use of the website constitutes acceptance of these terms. Client engagements are additionally governed by our Business Service Terms.',
    sections: [
      {
        heading: '1. Nature of services',
        body: [
          'Easy IT Setup is an independent B2B consultancy providing commercial infrastructure planning, architecture and configuration services. Nothing on this website constitutes consumer technical support, and we do not offer consumer services such as personal computer repair, virus removal or home device troubleshooting.',
        ],
      },
      {
        heading: '2. Independent provider',
        body: [
          'We are not affiliated with, endorsed by, or an authorised service centre for HP, Canon, Epson, Brother, Cisco, Ubiquiti, Hikvision, Dahua, Microsoft, or any OEM brand. Manufacturer names and trademarks referenced on this site belong to their respective owners and are used only to describe categories of equipment we work with.',
        ],
      },
      {
        heading: '3. Website content',
        body: [
          'Content on this website, including field guides, is provided for general business information. Guides are not a substitute for engagement-specific engineering advice; infrastructure decisions should be validated against your premises, equipment and applicable codes. We disclaim liability for reliance on general website content without an engagement.',
        ],
      },
      {
        heading: '4. Intellectual property',
        body: [
          'All website text, layout, guides and design are the property of Easy IT Setup and may not be copied or republished without written permission. Quoting brief excerpts with attribution and a link is permitted for business commentary.',
        ],
      },
      {
        heading: '5. Limitation of liability',
        body: [
          'To the maximum extent permitted by law, Easy IT Setup is not liable for indirect, incidental or consequential losses arising from website use. Nothing in these terms limits liability that cannot be limited by law.',
        ],
      },
      {
        heading: '6. Governing law',
        body: [
          'These terms are governed by the laws of India, with courts in our city of registration having exclusive jurisdiction, except where mandatory consumer or business protection law in your jurisdiction provides otherwise. Engagement-specific disputes are handled per our Business Service Terms.',
        ],
      },
      {
        heading: '7. Changes',
        body: ['We may update these terms as our services evolve. The current version is always published on this page with its effective date.'],
      },
    ],
  },
  {
    slug: 'business-service-terms',
    title: 'Business Service Terms',
    category: 'Service & Delivery',
    updated: '1 December 2026',
    intro:
      'These terms apply to contracted B2B engagements between Easy IT Setup and a business client. Each engagement is also governed by its individual statement of work ("SOW"), which prevails over these terms where the two conflict.',
    sections: [
      {
        heading: '1. Engagement model',
        body: ['Engagements begin with a written scope intake and proceed through our Review Process: scope intake, authorised remote or on-site review, change-controlled execution, and handover with documentation. Work outside an approved SOW requires a change request before it is performed.'],
      },
      {
        heading: '2. Authorisation and access',
        body: [
          'Clients must provide written authorisation for any remote access or physical access to premises and systems, as described in our Remote Access Authorisation policy. Clients confirm they have the right to authorise work on the infrastructure in question, including where premises are leased.',
        ],
      },
      {
        heading: '3. Change-controlled execution',
        body: [
          'Configuration changes to production business systems are executed within agreed maintenance windows, with rollback points recorded before changes are applied. Emergency changes requested by the client outside agreed windows are documented after the fact and may attract revised scheduling terms.',
        ],
      },
      {
        heading: '4. Client responsibilities',
        body: [
          'Clients agree to: provide accurate information about their systems and premises; ensure a knowledgeable business representative is available during review and handover; provide safe and lawful site access for India on-site visits; and maintain their own licences for any software involved in an engagement.',
        ],
      },
      {
        heading: '5. Deliverables and acceptance',
        body: [
          'Deliverables (designs, configurations, documentation, test evidence) are listed per SOW. Clients have 10 business days from handover to review deliverables and raise written objections; after that period, deliverables are deemed accepted.',
        ],
      },
      {
        heading: '6. Warranties and disclaimers',
        body: [
          'We warrant that services are performed with reasonable professional skill and care. We do not warrant uninterrupted operation of client infrastructure after handover, because ongoing operation depends on client environments, third-party services and equipment we do not control. Equipment warranties remain the responsibility of the manufacturer or supplier.',
        ],
      },
      {
        heading: '7. Liability',
        body: [
          'Except for wilful misconduct or breach of confidentiality, each party\u2019s aggregate liability under an engagement is limited to the fees paid for that engagement. Neither party is liable for indirect or consequential loss. Nothing limits liability that cannot be limited by law.',
        ],
      },
      {
        heading: '8. Confidentiality and data',
        body: ['Each party protects the other\u2019s confidential information with at least the care it applies to its own. Where we process personal data on a client\u2019s behalf, our Data Processing Addendum applies.'],
      },
      {
        heading: '9. Termination and payment',
        body: ['Payment, cancellation and refund conditions are set out in our Payment, Cancellation & Refund Policy and per-SOW milestones.'],
      },
    ],
  },
  {
    slug: 'remote-access-authorisation',
    title: 'Remote Access Authorisation',
    category: 'Service & Delivery',
    updated: '1 December 2026',
    intro:
      'Remote review and configuration are central to how we serve businesses in both India and the United States. This policy defines the authorisation, scope and audit standards that apply every time we connect to a client system remotely.',
    sections: [
      {
        heading: '1. Written authorisation before access',
        body: [
          'We do not connect to any client system without written authorisation from a person with authority over that system. Authorisation identifies the systems in scope, the purpose of access, the window of time, and the named engineer or engineers who may connect. Verbal permission is never sufficient.',
        ],
      },
      {
        heading: '2. Least-privilege access paths',
        body: [
          'Remote access uses the narrowest path that accomplishes the task: a time-limited account, a client-supervised screen share, a vendor-managed gateway the client controls, or a temporary port opening scheduled for the window. We do not install persistent remote-control software on business systems, and we do not retain elevated credentials after an engagement or window closes.',
        ],
      },
      {
        heading: '3. Scope boundaries',
        body: [
          'Access is limited to the systems named in the authorisation. If review reveals a connected system that needs attention outside the authorisation, we document the finding and request a separate authorisation rather than extending access ourselves.',
        ],
      },
      {
        heading: '4. Audit trail',
        body: ['Every remote session is logged with start and end times, systems touched, changes made, and the authorisation reference. Session logs are provided to the client at handover and retained per our Security Practices.'],
      },
      {
        heading: '5. Revocation',
        body: ['Clients may revoke authorisation at any time, in writing or through their designated contact. On revocation, active sessions are closed and any temporary access we hold is surrendered.'],
      },
    ],
  },
  {
    slug: 'data-processing-addendum',
    title: 'Data Processing Addendum (DPA)',
    category: 'Privacy & Data',
    updated: '1 December 2026',
    intro:
      'This Data Processing Addendum ("DPA") forms part of our Business Service Terms and applies where Easy IT Setup processes personal data on a client\u2019s behalf as a processor. It is designed to satisfy the GDPR Article 28 requirements and equivalent processing obligations under the India DPDP Act, 2023.',
    sections: [
      {
        heading: '1. Roles and scope',
        body: [
          'The client is the controller (or an intermediary processor); Easy IT Setup is the processor. This DPA covers personal data processed in connection with delivering contracted infrastructure services — for example, business contact details in a network inventory, or personnel names in access control documentation.',
        ],
      },
      {
        heading: '2. Instructions and compliance',
        body: ['We process personal data only on the client\u2019s documented instructions, and only for the purposes of the engagement, unless required by law. We inform the client if an instruction appears to breach data protection law.'],
      },
      {
        heading: '3. Confidentiality and personnel',
        body: ['Personnel with access to engagement data are bound by confidentiality obligations and receive access on a need-to-know basis only.'],
      },
      {
        heading: '4. Security measures',
        body: ['We apply the technical and organisational measures described in our Security Practices, including encryption in transit, least-privilege access, and secure device handling.'],
      },
      {
        heading: '5. Subprocessors',
        body: [
          'We engage the subprocessors and field partners listed in our Subprocessor & Third-Party Field Partner Disclosure, under written terms no less protective than this DPA. We notify the client of changes to that list in advance where practicable, giving the client a reasonable period to object.',
        ],
      },
      {
        heading: '6. Data subject rights and assistance',
        body: ['We assist the client in responding to requests from data subjects (access, correction, erasure, objection) as far as the engagement data allows, and assist with security, breach notification and impact assessments.'],
      },
      {
        heading: '7. International transfers',
        body: [
          'Engagement data may be processed by our India engineering team. Where personal data originates in the EEA or UK, transfers are made under the EU Standard Contractual Clauses (Module 3, processor to processor or controller-to-processor as applicable) together with supplementary measures where required. A copy of the transfer mechanism is available on request.',
        ],
      },
      {
        heading: '8. Breach notification',
        body: ['On becoming aware of a personal data breach affecting engagement data, we notify the client without undue delay and within 48 hours, with information reasonably required for the client\u2019s own assessment and notifications.'],
      },
      {
        heading: '9. Return and deletion',
        body: ['At the end of an engagement, we return or delete engagement data containing personal data at the client\u2019s choice, except where retention is required by law, in which case we retain it under confidentiality and delete it when the retention period ends.'],
      },
      {
        heading: '10. Audits',
        body: ['On reasonable notice, we make available information and records to demonstrate compliance with this DPA, and cooperate with audits the client is legally or contractually required to conduct.'],
      },
    ],
  },
  {
    slug: 'subprocessor-and-field-partner-disclosure',
    title: 'Subprocessor & Third-Party Field Partner Disclosure',
    category: 'Transparency & Trust',
    updated: '1 December 2026',
    intro:
      'We believe B2B clients should know exactly who touches their infrastructure and data. This page discloses the categories of subprocessors we use and the third-party field partner model that supports US physical work.',
    sections: [
      {
        heading: '1. Subprocessor categories',
        body: ['Our engagements rely on the following categories of subprocessors, each under written agreement:'],
        bullets: [
          'Cloud hosting and data storage: our enquiry intake and documentation systems are hosted on a commercial cloud platform with data centres and strict access controls',
          'Email and scheduling: business email provider for correspondence and engagement scheduling',
          'Accounting and invoicing: service provider for quotations, invoices and payment records',
        ],
      },
      {
        heading: '2. Third-party field partners (United States)',
        body: [
          'Our United States delivery model is remote: architecture, review and guided configuration are performed by our India engineering team. Where a US engagement needs physical hands — running cable, mounting equipment, racking hardware — we coordinate vetted local third-party field technicians on the client\u2019s behalf. This capability is scalable and engaged per project; it is not a permanent in-house US field team.',
        ],
      },
      {
        heading: '3. Vetting standard for field partners',
        body: ['Field partners are engaged only after verification of:'],
        bullets: [
          'Business registration and liability insurance appropriate to the task',
          'Relevant trade qualifications or certifications for cabling, electrical coordination or equipment mounting',
          'A completed background screening for technicians entering client premises',
          'Written agreement to our change-control, documentation and site-conduct standards',
        ],
      },
      {
        heading: '4. Client visibility and consent',
        body: [
          'When an engagement will involve a field partner, we name the partner, the tasks and the premises in the statement of work before any visit is scheduled. Clients always know in advance who will be on site. Field partners never receive remote access to business systems; their scope is physical work as defined in the SOW.',
        ],
      },
      {
        heading: '5. Changes to this disclosure',
        body: ['We update this page when subprocessor categories or field partner arrangements change. Questions can be raised through the Business Enquiry form.'],
      },
    ],
  },
  {
    slug: 'payment-cancellation-refund-policy',
    title: 'Payment, Cancellation & Refund Policy',
    category: 'Service & Delivery',
    updated: '1 December 2026',
    intro:
      'This policy describes how Easy IT Setup invoices B2B engagements, and the conditions for cancellation and refunds. Engagement-specific commercial terms are always confirmed in the statement of work.',
    sections: [
      {
        heading: '1. Quotations and invoicing',
        body: [
          'All services are quoted in writing before work begins, itemised by phase (review, execution, handover). Quotations are valid for 30 days. Invoices are issued per SOW milestones — typically at engagement start and on handover — with payment terms of 15 days for India engagements and 15 days for US engagements unless the SOW states otherwise. We are an independent Indian consultancy; applicable taxes are stated separately on each invoice.',
        ],
      },
      {
        heading: '2. Accepted payment methods',
        body: ['We accept bank transfer (Indian clients) and international wire transfer (US clients). Card payments are supported for invoiced amounts where a payment processor is engaged; processor fees, if any, are disclosed on the invoice.'],
      },
      {
        heading: '3. Cancellation by the client',
        body: [
          'Engagements may be cancelled in writing before a phase begins at no cost for that phase. Once a review or execution phase has started, time and expenses incurred to the point of cancellation are invoiced, and any unstarted balance is cancelled without penalty.',
        ],
      },
      {
        heading: '4. Rescheduling and site visits (India)',
        body: [
          'India on-site visits may be rescheduled at no charge with at least 48 hours\u2019 notice. Visits rescheduled with less notice, or where our engineers arrive to find access unarranged, may attract a reasonable visit fee, disclosed in the SOW.',
        ],
      },
      {
        heading: '5. Field partner costs (US)',
        body: [
          'Where a US engagement includes third-party field technician work, those costs are quoted as pass-through items with a coordination margin stated in the SOW. Cancellation of a scheduled field visit follows the partner\u2019s window, which we disclose before booking.',
        ],
      },
      {
        heading: '6. Refunds',
        body: [
          'If we fail to deliver a contracted phase, the fees for that phase are refunded in full or the phase is re-performed at our cost, at the client\u2019s choice. Completed and accepted phases are not refundable. Approved refunds are processed to the original payment method within 10 business days.',
        ],
      },
      {
        heading: '7. Disputed invoices',
        body: ['Clients may dispute an invoice in writing within 10 business days of receipt; we will review in good faith and the undisputed portion remains payable on normal terms.'],
      },
    ],
  },
  {
    slug: 'communication-and-marketing-policy',
    title: 'Communication & Marketing Policy',
    category: 'Transparency & Trust',
    updated: '1 December 2026',
    intro:
      'This policy sets out how we communicate with business contacts, the standards we hold ourselves to, and what we will never do — including the misleading urgency tactics common in consumer technical support.',
    sections: [
      {
        heading: '1. Our communication channels',
        body: ['We communicate with business contacts through: the enquiry form on this website, business email, scheduled video or phone calls, and — for India engagements — calls related to site visit scheduling. We identify ourselves, our company and the purpose of every communication.'],
      },
      {
        heading: '2. No urgency theatrics',
        body: ['We do not use countdown timers, fake security alerts, pop-up warnings, "your device is at risk" messaging, or cold calls claiming to detect problems on your systems. Our outreach, where it occurs, references a prior business relationship or a public business contact — never a scare.'],
      },
      {
        heading: '3. Marketing opt-in and opt-out',
        body: [
          'We send service updates to business contacts only with consent or within an existing engagement relationship. Every marketing email carries a working unsubscribe link, honoured within 5 business days. Enquiry data is used to answer the enquiry, not to auto-enrol contacts in marketing.',
        ],
      },
      {
        heading: '4. Accurate representation',
        body: [
          'All service descriptions on this site and in our communications state delivery mode accurately: India on-site plus remote, and US remote delivery from India with vetted field partner coordination where physical work is needed. We do not imply a local office, local workforce or brand authorisation that does not exist.',
        ],
      },
      {
        heading: '5. Recording and calls',
        body: ['Where a scheduled call is recorded for documentation, we say so at the start and provide the recording to the client on request. We do not record unsolicited calls.'],
      },
    ],
  },
  {
    slug: 'independent-provider-and-trademark-disclaimer',
    title: 'Independent Provider & Trademark Disclaimer',
    category: 'Transparency & Trust',
    updated: '1 December 2026',
    intro:
      'Easy IT Setup is an independent B2B workplace infrastructure consultancy. This page states plainly what our independence means in relation to equipment manufacturers.',
    sections: [
      {
        heading: '1. No affiliation, endorsement or authorisation',
        body: [
          'We are NOT affiliated with, endorsed by, sponsored by, or an authorised service centre, reseller under exclusive arrangement, or certified partner page for HP, Canon, Epson, Brother, Cisco, Ubiquiti, Hikvision, Dahua, Microsoft, or any OEM brand. We have no agreement with any manufacturer granting us preferred status, and we do not present ourselves otherwise.',
        ],
      },
      {
        heading: '2. Trademarks',
        body: [
          'All product names, brand names and trademarks referenced on this website are the property of their respective owners. References are descriptive — they identify categories of equipment our clients use and ask us to plan, configure or deploy. No trademark owner has reviewed, approved or endorses our services.',
        ],
      },
      {
        heading: '3. No OEM logos',
        body: ['We do not display manufacturer logos, brand imagery or other marks anywhere on this website, in our proposals or in our communications.'],
      },
      {
        heading: '4. Warranty independence',
        body: [
          'Our configuration and deployment services are independent of manufacturer warranties. Equipment defects, firmware issues and hardware replacement remain matters between the client and the manufacturer or supplier. We will always tell a client when a matter belongs with the OEM rather than with us.',
        ],
      },
      {
        heading: '5. Scope of independence',
        body: ['Independence also means we are paid by our clients, not by referral commissions disguised as advice. Where a supply relationship offers us an incentive, we disclose it in the SOW.'],
      },
    ],
  },
  {
    slug: 'business-identity-and-service-disclosure',
    title: 'Business Identity & Service Disclosure',
    category: 'Transparency & Trust',
    updated: '1 December 2026',
    intro:
      'This page discloses who we are, where we operate, and exactly how our services are delivered, so that prospective clients can make an informed decision without ambiguity.',
    sections: [
      {
        heading: '1. Who we are',
        body: [
          'Easy IT Setup is an independent B2B workplace infrastructure consultancy headquartered in India. We plan, architect and configure commercial office networks, business print fleets and commercial camera/PoE systems. We serve businesses across India and the United States.',
        ],
      },
      {
        heading: '2. How we deliver in India',
        body: [
          'India engagements are delivered through on-site physical engineering visits across business hubs — premises visits for surveys, cabling supervision, equipment mounting, racking and commissioning — combined with remote configuration where appropriate.',
        ],
      },
      {
        heading: '3. How we deliver in the United States',
        body: [
          'US engagements are delivered remotely: review, architecture and guided configuration are performed by our India engineering team working with your business representatives. We maintain scalable capability to coordinate vetted local US third-party field technicians for physical cabling, mounting or hands-on hardware tasks when an engagement requires them. We do not operate a physical US office.',
        ],
      },
      {
        heading: '4. What we are not',
        body: ['For absolute clarity, we are not: a consumer technical support provider, a virus or malware removal service, a PC or laptop repair shop, an authorised service centre for any brand, or an emergency callout service. Businesses needing those services should engage providers who specialise in them.'],
      },
      {
        heading: '5. Business contact',
        body: ['Prospective and current clients can reach us through the Business Enquiry form, which routes directly to our engineering team, or to the specific department named in our Compliance & Transparency page.'],
      },
    ],
  },
  {
    slug: 'compliance-and-transparency',
    title: 'Compliance & Transparency',
    category: 'Transparency & Trust',
    updated: '1 December 2026',
    intro:
      'We hold ourselves to a simple standard: a prospective client should be able to verify everything we claim without calling us. This page consolidates our compliance commitments and how to check them.',
    sections: [
      {
        heading: '1. Advertising and platform compliance',
        body: [
          'Our positioning, website content and advertising are designed to comply with Google Ads policies on third-party technical support services and misrepresentation. We serve businesses only, we do not use urgency or scare tactics, we make no unsupported performance claims, and we disclose our independent status and delivery model on every page of this site.',
        ],
      },
      {
        heading: '2. Regulatory posture',
        body: [
          'We operate as an Indian professional services business, registered and tax-compliant in India. For engagements touching personal data, we align with the India DPDP Act, 2023, GDPR where applicable, and CCPA/CPRA for US business contacts — see our Privacy Policy and Data Processing Addendum.',
        ],
      },
      {
        heading: '3. Publication of this policy library',
        body: [
          'Every policy in this library is published in full, free of charge, without registration. Version history is maintained internally; the effective date of each page shows the latest revision. We do not gate legal information behind a sales call.',
        ],
      },
      {
        heading: '4. Review commitments',
        body: [
          'We review this policy library at least annually and after any material change to our delivery model, subprocessors or applicable law. Material changes are reflected in the updated date on each affected page.',
        ],
      },
      {
        heading: '5. Contact for compliance matters',
        body: ['Compliance questions, regulator queries and audit requests can be raised through the Business Enquiry form marked "Compliance". We respond within 10 business days.'],
      },
    ],
  },
  {
    slug: 'security-practices',
    title: 'Security Practices',
    category: 'Service & Delivery',
    updated: '1 December 2026',
    intro:
      'This page describes the security practices Easy IT Setup applies across its own operations and its client engagements, so that clients and their auditors can evaluate us as part of their vendor review.',
    sections: [
      {
        heading: '1. Access control',
        body: ['Access to client systems is granted per engagement, per authorisation, with least privilege and time limits — see our Remote Access Authorisation policy. Access to our internal systems uses individual accounts, multi-factor authentication, and quarterly access reviews.'],
      },
      {
        heading: '2. Encryption',
        body: ['Client communications and documentation in transit are encrypted with TLS 1.2 or above. Engagement documentation at rest is stored on access-controlled systems; disk-level encryption is enabled on engineer laptops and portable media are not used for client data.'],
      },
      {
        heading: '3. Secure configuration standards',
        body: [
          'In client engagements we default to deny-by-default firewall and segmentation rules, unique credentials per device and per service, disabled default accounts, firmware baselines within supported versions, and administrative access separated from general office networks — for networks, print fleets and camera systems alike.',
        ],
      },
      {
        heading: '4. Device handling',
        body: [
          'Client equipment is handled under documented standards: no connecting client equipment to our own networks, no retaining device configuration exports beyond the engagement, and sanitisation verification for any device we help decommission — including print fleet storage, per our fleet retirement guide.',
        ],
      },
      {
        heading: '5. Logging and monitoring',
        body: ['Remote sessions are logged and provided to clients at handover. Our internal systems log administrative access and are reviewed monthly. Where an engagement includes managed monitoring, scope and alert routing are defined in the SOW.'],
      },
      {
        heading: '6. Incident response',
        body: ['Security incidents affecting our systems or engagement data are documented, contained, and notified to affected clients within 48 hours of confirmation, with a written summary of cause and remediation.'],
      },
      {
        heading: '7. Personnel',
        body: ['Engineers with client access complete confidentiality commitments and annual security awareness training covering phishing, social engineering and safe remote working.'],
      },
    ],
  },
  {
    slug: 'accessibility-statement',
    title: 'Accessibility Statement',
    category: 'Transparency & Trust',
    updated: '1 December 2026',
    intro:
      'Easy IT Setup is committed to making this website usable by the widest possible audience, including people with disabilities. This statement describes our conformance goals, the standards we follow, and how to report a problem.',
    sections: [
      {
        heading: '1. Standards we follow',
        body: ['This website is built to conform to the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA. We test layouts at multiple zoom levels and screen widths, maintain colour contrast that meets AA thresholds for text and interface elements, and use semantic HTML structure, landmarks and labels.'],
      },
      {
        heading: '2. Features we support',
        body: ['The site supports keyboard navigation with visible focus states, respects reduced-motion preferences for animations, uses real text (not images of text) for all content, and provides descriptive alternative text for meaningful images. Decorative graphics are hidden from assistive technology.'],
      },
      {
        heading: '3. Known limitations',
        body: ['The 3D network visualisation on our home page is decorative; its function is duplicated in text and cards beside it, and it is marked appropriately so it does not obstruct screen-reader navigation. Some photographs served from our stock photography provider may have generic alternative text.'],
      },
      {
        heading: '4. Feedback',
        body: ['If you encounter an accessibility barrier on this website, tell us through the Business Enquiry form marked "Accessibility". We aim to acknowledge reports within 5 business days and to fix confirmed barriers in the next site update.'],
      },
      {
        heading: '5. Enforcement',
        body: ['Where applicable law provides an accessibility enforcement route, we will engage with it constructively after our own response process has run.'],
      },
    ],
  },
  {
    slug: 'privacy-requests-policy',
    title: 'Privacy Requests Policy',
    category: 'Privacy & Data',
    updated: '1 December 2026',
    intro:
      'This policy explains how to make a privacy request to Easy IT Setup — for access, correction, erasure, objection, restriction, portability, or a CCPA/CPRA request — and how such requests are processed.',
    sections: [
      {
        heading: '1. Who can make a request',
        body: [
          'Requests may be made by individuals whose personal data we hold (for example, business representatives in our contact records), by clients acting on behalf of their personnel under a Data Processing Addendum, or by an authorised agent with written authority.',
        ],
      },
      {
        heading: '2. How to submit',
        body: [
          'Submit requests through the Business Enquiry form marked "Privacy Request", or in writing to the compliance contact on our Compliance & Transparency page. Include the request type, the data or engagement it concerns, and enough information for us to verify identity. We do not require identity documents by default — verification is proportionate to the data\u2019s sensitivity.',
        ],
      },
      {
        heading: '3. Verification',
        body: ['We verify the requester against engagement records before acting. Where a request concerns engagement data we process for a client, we forward the request to that client (as controller) and support their response rather than acting unilaterally.'],
      },
      {
        heading: '4. Timelines',
        body: ['We respond within:'],
        bullets: [
          'DPDP Act (India): within the timelines prescribed by the Act and its rules for grievance redressal',
          'GDPR (EEA/UK): one month, extendable by two further months for complex requests with notice',
          'CCPA/CPRA (California): 45 days, extendable once by a further 45 days with notice',
        ],
      },
      {
        heading: '5. Outcomes and refusal',
        body: [
          'We fulfil valid requests free of charge. Where a request cannot be met — for example, erasure of records we must retain by law, or data that does not identify the requester — we explain the specific reason in writing. Requests may be escalated as described in our Privacy Policy.',
        ],
      },
      {
        heading: '6. Complaints',
        body: ['If you are unsatisfied with our response, you may complain to our compliance contact in the first instance, and to your local supervisory authority or privacy regulator where applicable.'],
      },
    ],
  },
];

export const POLICY_CATEGORIES = ['Privacy & Data', 'Legal', 'Service & Delivery', 'Transparency & Trust'] as const;

export function getPolicy(slug: string): Policy | undefined {
  return POLICIES.find((p) => p.slug === slug);
}
