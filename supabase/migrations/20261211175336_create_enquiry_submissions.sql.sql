/*
# Create enquiry_submissions table

1. New Tables
   - `enquiry_submissions`: stores B2B enquiry form submissions from prospective
     commercial clients of Easy IT Setup.
     - `id` (uuid, primary key, defaults to gen_random_uuid())
     - `company_name` (text, not null) — the enquiring business's legal/registered name
     - `work_email` (text, not null) — business contact email
     - `region` (text, not null) — 'india' or 'united_states'
     - `service_mode` (text, not null) — 'remote' | 'india_onsite' | 'us_remote_field_partner'
     - `affected_system` (text, not null) — 'network' | 'printers' | 'cameras' | 'other'
     - `scope_notes` (text) — free-form description of infrastructure scope
     - `consent_contact` (boolean, not null) — consent to be contacted about this enquiry
     - `consent_privacy` (boolean, not null) — consent to the Privacy Policy
     - `created_at` (timestamptz, default now())

2. Security
   - RLS enabled on `enquiry_submissions`.
   - No public SELECT policy: submissions are private intake records readable only
     by the operator via service-role tooling (service_role bypasses RLS but needs
     an explicit GRANT).
   - anon + authenticated may INSERT only, with column-restricted grants, and the
     INSERT policy requires both consent flags to be true, server-side.
   - service_role granted INSERT/SELECT for operator-side retrieval.

3. Notes
   - No auth system exists in this app (no sign-in screen), so policies target
     anon + authenticated.
*/

CREATE TABLE IF NOT EXISTS enquiry_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  company_name text NOT NULL,
  work_email text NOT NULL,
  region text NOT NULL CHECK (region IN ('india', 'united_states')),
  service_mode text NOT NULL CHECK (service_mode IN ('remote', 'india_onsite', 'us_remote_field_partner')),
  affected_system text NOT NULL CHECK (affected_system IN ('network', 'printers', 'cameras', 'other')),
  scope_notes text,
  consent_contact boolean NOT NULL DEFAULT false,
  consent_privacy boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE enquiry_submissions ENABLE ROW LEVEL SECURITY;

GRANT INSERT (company_name, work_email, region, service_mode, affected_system, scope_notes, consent_contact, consent_privacy)
  ON enquiry_submissions TO anon, authenticated;
GRANT SELECT, INSERT ON enquiry_submissions TO service_role;

DROP POLICY IF EXISTS "Public may submit enquiries with consent" ON enquiry_submissions;
CREATE POLICY "Public may submit enquiries with consent"
ON enquiry_submissions FOR INSERT
TO anon, authenticated
WITH CHECK (consent_contact = true AND consent_privacy = true);