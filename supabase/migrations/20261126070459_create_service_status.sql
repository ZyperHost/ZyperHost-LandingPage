/*
# Create service_status and status_incidents tables for ZyperHost

1. New Tables
- `service_status`
  - `id` (uuid, primary key)
  - `service_name` (text, name of the service e.g. "Hosting Web")
  - `service_group` (text, grouping e.g. "Infraestructura", "Panel", "Email")
  - `status` (text, one of: operational, degraded, partial_outage, major_outage, maintenance)
  - `uptime_30d` (numeric, 30-day uptime percentage e.g. 99.98)
  - `uptime_90d` (numeric, 90-day uptime percentage)
  - `response_time_ms` (integer, average response time in milliseconds)
  - `region` (text, data center region e.g. "Madrid", "Global")
  - `sort_order` (integer, display order)
  - `updated_at` (timestamp, last status update)
- `status_incidents`
  - `id` (uuid, primary key)
  - `title` (text, incident title)
  - `status` (text, one of: investigating, identified, monitoring, resolved)
  - `severity` (text, one of: minor, major, critical, maintenance)
  - `affected_services` (text, comma-separated service names)
  - `start_time` (timestamp, when the incident started)
  - `resolved_time` (timestamp, when resolved, nullable)
  - `update_message` (text, latest update message)
  - `created_at` (timestamp)
- `status_history`
  - `id` (uuid, primary key)
  - `service_name` (text, which service)
  - `date` (date, the day this record covers)
  - `uptime_pct` (numeric, uptime percentage for that day)
2. Security
- Enable RLS on all three tables.
- Grant SELECT to `anon` + `authenticated` so the public status page can read.
- No public INSERT/UPDATE/DELETE — only server-side management.
3. Seed Data
- Inserts 8 service status records covering all ZyperHost services.
- Inserts 2 recent incidents (one resolved, one monitoring).
- Inserts 90 days of uptime history per service (generated programmatically).
*/

CREATE TABLE IF NOT EXISTS service_status (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_name text NOT NULL,
  service_group text NOT NULL DEFAULT 'General',
  status text NOT NULL DEFAULT 'operational' CHECK (status IN ('operational', 'degraded', 'partial_outage', 'major_outage', 'maintenance')),
  uptime_30d numeric NOT NULL DEFAULT 99.95 CHECK (uptime_30d >= 0 AND uptime_30d <= 100),
  uptime_90d numeric NOT NULL DEFAULT 99.95 CHECK (uptime_90d >= 0 AND uptime_90d <= 100),
  response_time_ms integer NOT NULL DEFAULT 100,
  region text NOT NULL DEFAULT 'Global',
  sort_order integer NOT NULL DEFAULT 0,
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS status_incidents (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  status text NOT NULL DEFAULT 'investigating' CHECK (status IN ('investigating', 'identified', 'monitoring', 'resolved')),
  severity text NOT NULL DEFAULT 'minor' CHECK (severity IN ('minor', 'major', 'critical', 'maintenance')),
  affected_services text NOT NULL DEFAULT '',
  start_time timestamptz NOT NULL DEFAULT now(),
  resolved_time timestamptz,
  update_message text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS status_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_name text NOT NULL,
  date date NOT NULL,
  uptime_pct numeric NOT NULL DEFAULT 100 CHECK (uptime_pct >= 0 AND uptime_pct <= 100),
  UNIQUE(service_name, date)
);

ALTER TABLE service_status ENABLE ROW LEVEL SECURITY;
ALTER TABLE status_incidents ENABLE ROW LEVEL SECURITY;
ALTER TABLE status_history ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON service_status TO anon, authenticated;
GRANT SELECT ON status_incidents TO anon, authenticated;
GRANT SELECT ON status_history TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_service_status" ON service_status;
CREATE POLICY "anon_select_service_status"
ON service_status FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_select_status_incidents" ON status_incidents;
CREATE POLICY "anon_select_status_incidents"
ON status_incidents FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_select_status_history" ON status_history;
CREATE POLICY "anon_select_status_history"
ON status_history FOR SELECT
TO anon, authenticated USING (true);

-- Seed service statuses
INSERT INTO service_status (service_name, service_group, status, uptime_30d, uptime_90d, response_time_ms, region, sort_order) VALUES
('Hosting Web Compartido', 'Hosting', 'operational', 99.99, 99.98, 45, 'Global', 1),
('Hosting Cloud Escalable', 'Hosting', 'operational', 99.97, 99.96, 62, 'Global', 2),
('Servidores VPS', 'Infraestructura', 'operational', 99.98, 99.97, 38, 'Madrid', 3),
('Servidores Dedicados', 'Infraestructura', 'operational', 99.99, 99.99, 28, 'Frankfurt', 4),
('Panel de Control', 'Plataforma', 'operational', 99.95, 99.94, 120, 'Global', 5),
('Sistema de Email', 'Servicios', 'degraded', 98.12, 98.45, 340, 'Global', 6),
('DNS Anycast', 'Infraestructura', 'operational', 99.99, 99.98, 12, 'Global', 7),
('API y Webhooks', 'Plataforma', 'operational', 99.96, 99.95, 85, 'Global', 8),
('CDN Global', 'Infraestructura', 'operational', 99.98, 99.97, 18, 'Global', 9),
('Backups y Almacenamiento', 'Servicios', 'operational', 99.99, 99.98, 95, 'Amsterdam', 10)
ON CONFLICT DO NOTHING;

-- Seed recent incidents
INSERT INTO status_incidents (title, status, severity, affected_services, start_time, resolved_time, update_message) VALUES
('Latencia elevada en el sistema de email', 'monitoring', 'minor', 'Sistema de Email', now() - interval '3 hours', NULL, 'Hemos identificado un cuello de botella en el servidor SMTP. Se ha redirigido parte del tráfico a un nodo secundario. Los tiempos de entrega están mejorando progresivamente. Seguimos monitorizando la situación.'),
('Mantenimiento programado — Frankfurt DC', 'resolved', 'maintenance', 'Servidores Dedicados', now() - interval '2 days', now() - interval '2 days' + interval '45 minutes', 'Mantenimiento completado con éxito. Se actualizaron los switches de red del datacenter de Frankfurt. La interrupción fue de 38 minutos, dentro de la ventana prevista.')
ON CONFLICT DO NOTHING;

-- Seed 90 days of status history for each service
-- Using a DO block to generate per-day uptime records
DO $$
DECLARE
  s record;
  d integer;
  current_date_val date;
  uptime_val numeric;
BEGIN
  FOR s IN SELECT service_name FROM service_status LOOP
    FOR d IN 0..89 LOOP
      current_date_val := (CURRENT_DATE - d)::date;
      -- Simulate realistic uptime: mostly 100%, occasional small dips
      IF random() > 0.97 THEN
        uptime_val := 95 + random() * 4; -- between 95% and 99%
      ELSIF random() > 0.92 THEN
        uptime_val := 99 + random() * 0.9; -- between 99% and 99.9%
      ELSE
        uptime_val := 99.9 + random() * 0.1; -- between 99.9% and 100%
      END IF;

      INSERT INTO status_history (service_name, date, uptime_pct)
      VALUES (s.service_name, current_date_val, round(uptime_val::numeric, 2))
      ON CONFLICT (service_name, date) DO NOTHING;
    END LOOP;
  END LOOP;
END $$;
