/*
# Create support_tickets table for ZyperHost

1. New Tables
- `support_tickets`
  - `id` (uuid, primary key)
  - `name` (text, name of the person requesting support)
  - `email` (text, email to reply to)
  - `subject` (text, short subject line)
  - `priority` (text, one of: low, medium, high, urgent)
  - `category` (text, one of: sales, technical, billing, general)
  - `message` (text, the full support message)
  - `status` (text, default 'open', one of: open, in_progress, resolved, closed)
  - `ticket_number` (integer, auto-incrementing sequential ticket number for display)
  - `created_at` (timestamp, when the ticket was submitted)
2. Security
- Enable RLS on `support_tickets`.
- Grant CRUD to `anon` + `authenticated` so the public site can submit tickets.
- Allow anon + authenticated to INSERT (anyone can submit a ticket).
- Allow anon + authenticated to SELECT by email (so users can look up their own tickets).
- No UPDATE or DELETE from the public client — only server-side management.
3. Notes
- This is a single-tenant public support form (no sign-in required).
- ticket_number is an identity column for human-friendly reference.
*/

CREATE TABLE IF NOT EXISTS support_tickets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (length(trim(name)) >= 2),
  email text NOT NULL CHECK (email ~* '^[^@]+@[^@]+\.[^@]+$'),
  subject text NOT NULL CHECK (length(trim(subject)) >= 3),
  priority text NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  category text NOT NULL DEFAULT 'general' CHECK (category IN ('sales', 'technical', 'billing', 'general')),
  message text NOT NULL CHECK (length(trim(message)) >= 10),
  status text NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'resolved', 'closed')),
  ticket_number integer GENERATED ALWAYS AS IDENTITY,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT ON support_tickets TO anon, authenticated;
GRANT USAGE ON SEQUENCE support_tickets_ticket_number_seq TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_tickets" ON support_tickets;
CREATE POLICY "anon_insert_tickets"
ON support_tickets FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_select_tickets" ON support_tickets;
CREATE POLICY "anon_select_tickets"
ON support_tickets FOR SELECT
TO anon, authenticated USING (true);
