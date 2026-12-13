import { Server, Cloud, Database, Globe, Shield, Cpu } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

type Accent = 'primary' | 'accent';

const accentMap: Record<Accent, { bg: string; text: string; dot: string; blur: string }> = {
  primary: {
    bg: 'bg-primary-500/15',
    text: 'text-primary-400',
    dot: 'bg-primary-400',
    blur: 'bg-primary-500/10',
  },
  accent: {
    bg: 'bg-accent-500/15',
    text: 'text-accent-400',
    dot: 'bg-accent-400',
    blur: 'bg-accent-500/10',
  },
};

const services = [
  {
    icon: <Server className="h-6 w-6" />,
    title: 'Hosting Web Compartido',
    desc: 'Sitios web rápidos y seguros con cPanel, SSL gratis y migración incluida. Ideal para WordPress y CMS.',
    features: ['SSD NVMe ilimitado', 'Certificado SSL gratuito', 'Migración sin coste', 'Backups diarios'],
    badge: 'Más popular',
    accent: 'primary' as Accent,
  },
  {
    icon: <Cloud className="h-6 w-6" />,
    title: 'Hosting Cloud Escalable',
    desc: 'Recursos dedicados que se ajustan automáticamente al tráfico. Paga solo lo que consumes.',
    features: ['Auto-escalado vertical', 'Recursos aislados', 'IP dedicada', 'Panel propio'],
    badge: null,
    accent: 'accent' as Accent,
  },
  {
    icon: <Cpu className="h-6 w-6" />,
    title: 'Servidores VPS',
    desc: 'Máquinas virtuales con CPU dedicada y control total. Elige tu SO y configura a tu medida.',
    features: ['CPU y RAM dedicadas', 'Root completo', 'Snapshot bajo demanda', 'Anti-DDoS incluido'],
    badge: null,
    accent: 'primary' as Accent,
  },
  {
    icon: <Database className="h-6 w-6" />,
    title: 'Servidores Dedicados',
    desc: 'Hardware exclusivo para máximo rendimiento. Procesadores AMD EPYC y conexiones de 10 Gbps.',
    features: ['Hardware 100% tuyo', 'Hasta 10 Gbps', 'RAID configurable', 'IPMI / KVM remoto'],
    badge: 'Premium',
    accent: 'accent' as Accent,
  },
  {
    icon: <Globe className="h-6 w-6" />,
    title: 'Registro de Dominios',
    desc: 'Registra y gestiona dominios con DNS gestionado, redirección y protección de privacidad WHOIS.',
    features: ['.com desde 8,99 €', 'DNS gestionado', 'Privacidad WHOIS', 'Transferencia gratuita'],
    badge: null,
    accent: 'primary' as Accent,
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: 'Seguridad y SSL',
    desc: 'Protección anti-DDoS, firewalls y certificados SSL de validación extendida para tu negocio.',
    features: ['Anti-DDoS L3/L4/L7', 'WAF inteligente', 'SSL EV y wildcard', 'Monitorización 24/7'],
    badge: null,
    accent: 'accent' as Accent,
  },
];

export function Services() {
  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Servicios"
          title="Todo lo que necesitas para estar online"
          subtitle="Desde un blog personal hasta una aplicación con millones de usuarios: tenemos la infraestructura adecuada para cada etapa."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.title} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

type Service = (typeof services)[number];

function ServiceCard({ icon, title, desc, features, badge, accent }: Service) {
  const c = accentMap[accent];
  return (
    <div className="group relative overflow-hidden rounded-2xl glass p-6 transition-all hover:border-white/20 hover:shadow-xl hover:shadow-ink-900/50">
      <div className={`absolute -right-12 -top-12 h-32 w-32 rounded-full ${c.blur} blur-2xl opacity-50 transition-opacity group-hover:opacity-100`} />

      {badge && (
        <span className={`absolute right-4 top-4 rounded-full ${c.bg} px-3 py-1 text-xs font-semibold ${c.text}`}>
          {badge}
        </span>
      )}

      <div className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${c.bg} ${c.text} transition-transform group-hover:scale-110`}>
        {icon}
      </div>

      <h3 className="font-display text-xl font-bold text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>

      <ul className="mt-5 space-y-2">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-sm text-slate-300">
            <span className={`h-1.5 w-1.5 rounded-full ${c.dot}`} />
            {f}
          </li>
        ))}
      </ul>

      <a
        href="#pricing"
        className={`mt-5 inline-flex items-center gap-1 text-sm font-semibold ${c.text} transition-colors hover:text-white`}
      >
        Ver precios →
      </a>
    </div>
  );
}
