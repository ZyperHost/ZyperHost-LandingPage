/*
# Create status_subscribers table for ZyperHost

1. New Tables
- `status_subscribers`
  - `id` (uuid, primary key)
  - `email` (text, unique, email address for notifications)
  - `notify_incidents` (boolean, receive incident alerts)
  - `notify_maintenance` (boolean, receive maintenance alerts)
  - `confirmed` (boolean, whether the subscriber confirmed via email — defaults true for now since no email service is configured)
  - `unsubscribe_token` (uuid, token for unsubscribe links)
  - `created_at` (timestamp)
2. Security
- Enable RLS on `status_subscribers`.
- Grant SELECT, INSERT to `anon` + `authenticated` so the public can subscribe.
- Grant DELETE to `anon` + `authenticated` so users can unsubscribe by token.
- No UPDATE from the public client.
3. Notes
- Single-tenant public subscription (no sign-in required).
- unsubscribe_token is generated automatically on insert so each subscription has a unique unsubscribe link.
*/

CREATE TABLE IF NOT EXISTS status_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL UNIQUE CHECK (email ~* '^[^@]+@[^@]+\.[^@]+$'),
  notify_incidents boolean NOT NULL DEFAULT true,
  notify_maintenance boolean NOT NULL DEFAULT true,
  confirmed boolean NOT NULL DEFAULT true,
  unsubscribe_token uuid NOT NULL DEFAULT gen_random_uuid(),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE status_subscribers ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, DELETE ON status_subscribers TO anon, authenticated;

DROP POLICY IF EXISTS "anon_insert_subscribers" ON status_subscribers;
CREATE POLICY "anon_insert_subscribers"
ON status_subscribers FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_select_subscribers" ON status_subscribers;
CREATE POLICY "anon_select_subscribers"
ON status_subscribers FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_delete_subscribers" ON status_subscribers;
CREATE POLICY "anon_delete_subscribers"
ON status_subscribers FOR DELETE
TO anon, authenticated USING (true);
