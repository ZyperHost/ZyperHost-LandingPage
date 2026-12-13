import { Gauge, RefreshCw, Lock, Headphones, GitBranch, BarChart3, Network, Boxes } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const features = [
  {
    icon: <Gauge className="h-6 w-6" />,
    title: 'Velocidad extrema',
    desc: 'Discos SSD NVMe hasta 20x más rápidos que HDD y HTTP/3 con QUIC para carga instantánea.',
  },
  {
    icon: <RefreshCw className="h-6 w-6" />,
    title: 'Backups automáticos',
    desc: 'Copias de seguridad programadas y restauración con un clic. Tus datos siempre a salvo.',
  },
  {
    icon: <Lock className="h-6 w-6" />,
    title: 'Seguridad avanzada',
    desc: 'Protección anti-DDoS, firewall WAF y parcheo automático de vulnerabilidades.',
  },
  {
    icon: <Headphones className="h-6 w-6" />,
    title: 'Soporte 24/7/365',
    desc: 'Ingenieros reales disponibles en cualquier momento por chat, ticket o teléfono.',
  },
  {
    icon: <GitBranch className="h-6 w-6" />,
    title: 'Despliegue Git',
    desc: 'Conecta tu repositorio y despliega automáticamente en cada push a main.',
  },
  {
    icon: <BarChart3 className="h-6 w-6" />,
    title: 'Panel de métricas',
    desc: 'Visualiza CPU, RAM, ancho de banda y tráfico en tiempo real desde tu panel.',
  },
  {
    icon: <Network className="h-6 w-6" />,
    title: 'CDN global',
    desc: 'Red Anycast en 14 regiones para entregar tu contenido desde el punto más cercano.',
  },
  {
    icon: <Boxes className="h-6 w-6" />,
    title: 'Stack moderno',
    desc: 'Node.js, PHP 8.3, Python, Ruby, Docker y bases de datos PostgreSQL y MySQL.',
  },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 lg:py-32 border-t border-white/5">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Características"
          title="Tecnología que trabaja para ti"
          subtitle="Cada plan incluye herramientas pensadas para que dediques tu tiempo al producto, no a la infraestructura."
        />

        <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="group">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500/20 to-accent-500/10 text-primary-400 transition-transform group-hover:scale-110">
                {f.icon}
              </div>
              <h3 className="font-display text-lg font-bold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
