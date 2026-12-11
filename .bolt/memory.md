# Project memory

## Product intent & audience

- Multi-page B2B website for "Easy IT Setup", an independent IT infrastructure provider — not consumer tech support.
- Audiences: businesses needing network, printer, and camera/CCTV setup; regional split between India (on-site field service) and United States (remote delivery via field partners).
- Key surfaces: Home (3D network map, regional scope switcher, testimonials, FAQ accordion), Field Guides directory (26 guides: 9 networks / 12 printers / 5 cameras), Process (four-phase engagement), The Business (independence & data-minimisation positioning), Business Enquiry (structured intake), Policy Library (15 full policies incl. DPDP, GDPR, CCPA/CPRA, DPA, subprocessors).
- Every page carries a disclaimer of no affiliation with OEMs (HP, Canon, Epson, Brother, Cisco, Ubiquiti, Hikvision, Dahua, Microsoft); no OEM logos anywhere.
- Home FAQ accordion: nine questions in three labelled categories — Remote Delivery (US remote model + field partners, written authorisation before access, India on-site), SLA & Engagement (response times, phase-based scoping/pricing, rescheduling/cancellation), Security & Compliance (DPDP/GDPR/CCPA alignment, no-OEM-affiliation, enquiry data access). Positioned between testimonials and closing enquiry banner; wording kept consistent with the policy library.

## Brand personality & voice

- Independent-provider, compliance-forward, precise and professional; avoids consumer tech-support tone and OEM branding cues.
- Emphasises transparency: explicit remote-vs-physical delivery boundaries, written authorisation before system access, data minimisation, consent-backed contact.

## Visual design & UX direction

- Interactive Three.js network topology on Home: India/US office nodes connected to network/print/camera systems, pointer-reactive.
- GSAP animations; scroll-linked phase highlighting on Process page.
- Dual-region (India/USA) service scope switcher as a recurring pattern (Home, The Business).
- Field Guides: search + category filters, plus an in-scope/out-of-scope triage panel ("One desk or the whole office?").
- FAQ accordion on Home: opens on first question, smooth animation, respects reduced-motion preferences, keyboard/screen-reader accessible.
- Enquiry form: company, work email, region, service mode, affected system, scope notes, two required consent checkboxes; database-enforced consent rules; confirmation screen on submit.
- Policies: one page each with section navigation and related-policy links.
- Lucide React icons only; no OEM logos.

## Decisions, constraints & rationale

- Stack: Vite + React, Tailwind CSS, GSAP, Three.js; avoid extra UI/icon packages unless requested (per `.bolt/prompt`).
- `@/` path alias for imports maps to `src/` (per `.bolt/prompt`).
- Dynamic Tailwind class construction (e.g. `bg-${tone}-600`) breaks production builds — use static class maps/lookups instead; keep class names aligned with styling hooks (e.g. process step highlight).
- Avoid leftover ternary/JSX fragments when refactoring — caused a parse error in `src/components/motion.tsx`.
- Enquiry submissions persist to the database; consent requirements enforced at DB level, not just form validation.
- Supabase client must be created tolerantly (not unconditionally): site must render when connection details aren't injected yet; enquiry form shows a clear "not connected yet" message instead of crashing; persistence resumes once credentials are injected (deployed environment).
- Authentication/security: keep any auth requirements and secure-storage references; never commit passwords, tokens, keys, or demo credentials.

## Open questions & assumptions

- Visual click-through not yet verified by the assistant — awaiting user review of the preview (incl. new FAQ accordion).
- Exact styling-hook/class-name conventions for scroll-linked Process highlighting may need confirmation.
- Region-specific content accuracy (India on-site / US remote partner model) assumed stated exactly as required by the user; confirm wording if it changes.
- FAQ answers should stay synchronised with the policy library and SLA/response-time wording; confirm if SLA commitments change.