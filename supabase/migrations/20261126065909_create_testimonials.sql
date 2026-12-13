/*
# Create testimonials table for ZyperHost

1. New Tables
- `testimonials`
  - `id` (uuid, primary key)
  - `name` (text, client name)
  - `role` (text, job title / company)
  - `avatar_initials` (text, 2-letter initials for avatar display)
  - `rating` (int, 1-5 star rating)
  - `review` (text, the testimonial text)
  - `company` (text, company name)
  - `verified` (boolean, whether the client is a verified hosting customer)
  - `sort_order` (int, display order)
  - `created_at` (timestamp)
2. Security
- Enable RLS on `testimonials`.
- Grant SELECT to `anon` + `authenticated` so the public site can display testimonials.
- INSERT/UPDATE/DELETE only server-side (no public policies for those verbs).
3. Seed Data
- Inserts 6 initial verified testimonials with ratings and reviews.
*/

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  role text NOT NULL,
  avatar_initials text NOT NULL DEFAULT '',
  rating integer NOT NULL DEFAULT 5 CHECK (rating >= 1 AND rating <= 5),
  review text NOT NULL CHECK (length(trim(review)) >= 10),
  company text NOT NULL DEFAULT '',
  verified boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

GRANT SELECT ON testimonials TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_testimonials" ON testimonials;
CREATE POLICY "anon_select_testimonials"
ON testimonials FOR SELECT
TO anon, authenticated USING (true);

INSERT INTO testimonials (name, role, avatar_initials, rating, review, company, verified, sort_order) VALUES
('Laura Méndez', 'CTO', 'LM', 5, 'Migramos desde otro proveedor y la diferencia es brutal. La web carga en menos de un segundo y el soporte responde en minutos, no en días. ZyperHost se ha convertido en un socio clave para nosotros.', 'NovaSoft', true, 1),
('Diego Fuentes', 'Fundador', 'DF', 5, 'Llevamos dos años con ZyperHost y no hemos tenido ni un solo corte de servicio. El panel es intuitivo y el despliegue con Git nos ahorra horas cada semana. Recomendadísimo.', 'TechCorp', true, 2),
('Ana Beltrán', 'Desarrolladora Full-Stack', 'AB', 5, 'Como desarrolladora valoro tener control total. El VPS con root, snapshots bajo demanda y Node.js preconfigurado me permite desplegar cualquier stack en minutos. Exactamente lo que necesitaba.', 'ByteWise', true, 3),
('Marcos Ríos', 'Director de E-commerce', 'MR', 4, 'Gestionamos una tienda online con alto tráfico estacional. El auto-escalado del hosting cloud nos ha permitido aguantar picas de Black Friday sin contratar un plan más caro. Muy contentos.', 'CloudPeak', true, 4),
('Sara Ortiz', 'Product Manager', 'SO', 5, 'El soporte 24/7 no es marketing: a las 3 de la mañana tuvimos un problema con un certificado SSL y lo resolvieron en 10 minutos con un ingeniero real al otro lado del chat. Impresionante.', 'DataFlow', true, 5),
('Javier Núñez', 'CEO', 'JN', 5, 'Probamos tres proveedores antes de llegar a ZyperHost. La relación precio-rendimiento es inmejorable y la migración fue completamente gratuita y sin interrupciones. No nos vamos a mover.', 'StackHub', true, 6)
ON CONFLICT DO NOTHING;
