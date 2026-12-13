import { useEffect, useState } from 'react';
import { Star, BadgeCheck, Quote, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

type Testimonial = {
  id: string;
  name: string;
  role: string;
  avatar_initials: string;
  rating: number;
  review: string;
  company: string;
  verified: boolean;
  sort_order: number;
};

const avatarColors = [
  'from-primary-400 to-accent-500',
  'from-accent-400 to-primary-500',
  'from-primary-500 to-accent-400',
  'from-accent-500 to-primary-400',
  'from-primary-400 to-primary-600',
  'from-accent-400 to-accent-600',
];

export function Testimonials() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setError(true);
      setLoading(false);
      return;
    }

    (async () => {
      const { data, error: queryError } = await supabase
        .from('testimonials')
        .select('id, name, role, avatar_initials, rating, review, company, verified, sort_order')
        .order('sort_order', { ascending: true });

      if (queryError || !data || data.length === 0) {
        setError(true);
      } else {
        setItems(data);
      }
      setLoading(false);
    })();
  }, []);

  const avg = items.length > 0 ? items.reduce((s, t) => s + t.rating, 0) / items.length : 0;

  return (
    <section className="relative py-24 lg:py-32 border-t border-white/5">
      <div className="absolute left-1/4 top-0 -z-10 h-[400px] w-[500px] rounded-full bg-primary-500/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Testimonios"
          title="Lo que dicen nuestros clientes"
          subtitle="Más de 12.000 empresas confían en ZyperHost. Estas son algunas de sus experiencias reales."
        />

        {loading ? (
          <div className="mt-14 flex items-center justify-center gap-2 text-slate-500">
            <Loader2 className="h-5 w-5 animate-spin" />
            Cargando testimonios…
          </div>
        ) : error ? (
          <p className="mt-14 text-center text-slate-500">No hay testimonios disponibles en este momento.</p>
        ) : (
          <>
            {/* Rating summary */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      className={`h-5 w-5 ${n <= Math.round(avg) ? 'fill-warning-500 text-warning-500' : 'fill-slate-700 text-slate-700'}`}
                    />
                  ))}
                </div>
                <span className="font-display text-lg font-bold text-white">{avg.toFixed(1)}</span>
                <span className="text-sm text-slate-500">de 5</span>
              </div>
              <span className="hidden h-5 w-px bg-white/10 sm:block" />
              <span className="text-sm text-slate-400">
                Basado en <span className="font-semibold text-white">{items.length}</span> reseñas verificadas
              </span>
            </div>

            {/* Testimonial grid */}
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {items.map((t, i) => (
                <TestimonialCard key={t.id} t={t} colorIndex={i} />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function TestimonialCard({ t, colorIndex }: { t: Testimonial; colorIndex: number }) {
  const colorClass = avatarColors[colorIndex % avatarColors.length];

  return (
    <div className="group relative flex flex-col rounded-2xl glass p-6 transition-all hover:border-white/20 hover:shadow-xl hover:shadow-ink-900/50">
      <Quote className="absolute right-5 top-5 h-8 w-8 text-white/5" />

      {/* Stars */}
      <div className="mb-4 flex gap-0.5">
        {[1, 2, 3, 4, 5].map((n) => (
          <Star
            key={n}
            className={`h-4 w-4 ${n <= t.rating ? 'fill-warning-500 text-warning-500' : 'fill-slate-700 text-slate-700'}`}
          />
        ))}
      </div>

      {/* Review text */}
      <p className="flex-1 text-sm leading-relaxed text-slate-300">"{t.review}"</p>

      {/* Author */}
      <div className="mt-6 flex items-center gap-3 border-t border-white/5 pt-5">
        <div className={`flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${colorClass} font-display text-sm font-bold text-white`}>
          {t.avatar_initials}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="truncate text-sm font-semibold text-white">{t.name}</p>
            {t.verified && (
              <BadgeCheck className="h-4 w-4 flex-shrink-0 text-primary-400" />
            )}
          </div>
          <p className="truncate text-xs text-slate-400">
            {t.role} · {t.company}
          </p>
        </div>
      </div>
    </div>
  );
}
