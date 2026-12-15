/*
# Create customer services and invoices tables (owner-scoped)

1. New Tables
- `customer_services`
  - `id` (uuid, primary key)
  - `user_id` (uuid, not null, defaults to the authenticated user, references auth.users)
  - `name` (text, not null) — display name of the service, e.g. "Starter Gaming"
  - `type` (text, not null) — service category: hosting, gaming, selfhosted, onsite
  - `status` (text, not null, default 'active') — active, provisioning, suspended
  - `plan_price` (numeric, not null) — recurring price
  - `unit` (text, not null, default '/mes') — billing unit label
  - `next_renewal` (date, not null) — next renewal date
  - `specs` (jsonb, not null, default '{}') — free-form spec details (RAM, slots, etc.)
  - `created_at` (timestamp)
- `customer_invoices`
  - `id` (uuid, primary key)
  - `user_id` (uuid, not null, defaults to the authenticated user, references auth.users)
  - `number` (text, not null, unique) — invoice number e.g. 2026-00042
  - `description` (text, not null) — what the invoice is for
  - `amount` (numeric, not null) — total amount in euros
  - `status` (text, not null, default 'pending') — paid, pending, overdue
  - `issued_at` (date, not null) — issue date
  - `due_at` (date, not null) — due date
  - `created_at` (timestamp)

2. Security
- Enable RLS on both tables.
- Grant SELECT on both to `authenticated` only (read-only area for customers).
- Owner-scoped SELECT policies: each authenticated user can only read rows where user_id = auth.uid().
- No INSERT/UPDATE/DELETE policies: invoices and services are managed by staff (service_role) for now.
- Indexes on user_id for fast per-customer lookups.

3. Notes
- This is a read-only customer area; staff manage records server-side (service_role bypasses RLS but still needs grants, added here for future edge functions).
*/

CREATE TABLE IF NOT EXISTS customer_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  type text NOT NULL,
  status text NOT NULL DEFAULT 'active',
  plan_price numeric(10,2) NOT NULL,
  unit text NOT NULL DEFAULT '/mes',
  next_renewal date NOT NULL,
  specs jsonb NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS customer_invoices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  number text NOT NULL UNIQUE,
  description text NOT NULL,
  amount numeric(10,2) NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  issued_at date NOT NULL,
  due_at date NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_customer_services_user ON customer_services(user_id);
CREATE INDEX IF NOT EXISTS idx_customer_invoices_user ON customer_invoices(user_id);

ALTER TABLE customer_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE customer_invoices ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON customer_services TO authenticated;
GRANT SELECT ON customer_invoices TO authenticated;
GRANT SELECT ON customer_services TO service_role;
GRANT SELECT ON customer_invoices TO service_role;

DROP POLICY IF EXISTS "Users can view own services" ON customer_services;
CREATE POLICY "Users can view own services"
ON customer_services FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can view own invoices" ON customer_invoices;
CREATE POLICY "Users can view own invoices"
ON customer_invoices FOR SELECT
TO authenticated
USING (auth.uid() = user_id);
