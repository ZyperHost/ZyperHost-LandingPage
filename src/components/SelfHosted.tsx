import { useState } from 'react';
import {
  Check, Cloud, ShieldCheck, FileText, MessageSquare, Images, Server, Lock,
  HardDrive, Workflow, Database, Globe, ArrowRight, Wrench,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading';

type SelfHostedApp = {
  id: string;
  name: string;
  icon: React.ReactNode;
  desc: string;
  price: number;
  popular?: boolean;
};

const selfHostedApps: SelfHostedApp[] = [
  {
    id: 'nextcloud',
    name: 'Nube privada (Nextcloud)',
    icon: <Cloud className="h-5 w-5" />,
    desc: 'Tu propio Google Drive: archivos, calendario, contactos y ofimática en tus servidores.',
    price: 199,
    popular: true,
  },
  {
    id: 'vaultwarden',
    name: 'Gestor de contraseñas (Vaultwarden)',
    icon: <Lock className="h-5 w-5" />,
    desc: 'Bóveda de contraseñas compartida para tu equipo, compatible con móviles y navegadores.',
    price: 99,
  },
  {
    id: 'onlyoffice',
    name: 'Ofimática online (OnlyOffice)',
    icon: <FileText className="h-5 w-5" />,
    desc: 'Editor de documentos, hojas de cálculo y presentaciones integrado en tu nube.',
    price: 149,
  },
  {
    id: 'matrix',
    name: 'Mensajería corporativa (Matrix)',
    icon: <MessageSquare className="h-5 w-5" />,
    desc: 'Chat y videollamadas interno, alternativa a Slack o WhatsApp para tu empresa.',
    price: 129,
  },
  {
    id: 'immich',
    name: 'Galería de fotos (Immich)',
    icon: <Images className="h-5 w-5" />,
    desc: 'Copia de seguridad automática de fotos y vídeos de todos los móviles de tu equipo.',
    price: 89,
  },
  {
    id: 'pihole',
    name: 'Bloqueo de publicidad (Pi-hole)',
    icon: <ShieldCheck className="h-5 w-5" />,
    desc: 'Filtro de anuncios y rastreadores para toda tu red de oficina o tienda.',
    price: 79,
  },
  {
    id: 'monitoring',
    name: 'Monitorización (Uptime Kuma)',
    icon: <Server className="h-5 w-5" />,
    desc: 'Panel de estado de tus servicios y avisos automáticos si algo se cae.',
    price: 69,
  },
  {
    id: 'n8n',
    name: 'Automatización (n8n)',
    icon: <Workflow className="h-5 w-5" />,
    desc: 'Automatiza tareas repetitivas entre tus aplicaciones sin depender de terceros.',
    price: 119,
  },
  {
    id: 'database',
    name: 'Base de datos gestionada',
    icon: <Database className="h-5 w-5" />,
    desc: 'PostgreSQL o MySQL dedicados, con backups diarios y acceso restringido.',
    price: 139,
  },
  {
    id: 'web',
    name: 'Hosting web propio',
    icon: <Globe className="h-5 w-5" />,
    desc: 'Servidor para tus páginas web con SSL, dominio y panel de gestión sencillo.',
    price: 109,
  },
  {
    id: 'nas',
    name: 'NAS y backups centralizados',
    icon: <HardDrive className="h-5 w-5" />,
    desc: 'Almacenamiento en red para todos los equipos con copias de seguridad automáticas.',
    price: 159,
  },
  {
    id: 'vpn',
    name: 'Red privada (VPN)',
    icon: <Lock className="h-5 w-5" />,
    desc: 'Acceso seguro a la red de tu oficina desde cualquier lugar del mundo.',
    price: 79,
  },
];

const includedInAll = [
  'Instalación completa por un técnico certificado',
  'Configuración de usuarios y permisos',
  'Certificados SSL y acceso seguro',
  'Copias de seguridad automáticas',
  'Actualizaciones gestionadas el primer año',
  'Formación básica a tu equipo',
];

export function SelfHosted() {
  const [checkout, setCheckout] = useState<string | null>(null);

  const handleHire = (appId: string) => {
    setCheckout(appId);
    setTimeout(() => setCheckout(null), 1500);
  };

  return (
    <section id="selfhosted" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 -z-10 grid-bg opacity-20" />
      <div className="absolute right-0 top-1/3 -z-10 h-[400px] w-[600px] rounded-full bg-primary-500/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Autoalojamiento"
          title="Tus servicios, en tus servidores"
          subtitle="Instalamos y mantenemos aplicaciones de código abierto en tus instalaciones o en nuestra nube. Tus datos nunca salen de tu control."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {selfHostedApps.map((app) => (
            <div
              key={app.id}
              className={`relative flex flex-col rounded-2xl p-6 transition-all ${
                app.popular
                  ? 'glass border-2 border-primary-500/40 shadow-xl shadow-primary-900/20'
                  : 'glass hover:border-white/20'
              }`}
            >
              {app.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
                  Más solicitado
                </span>
              )}
              <div className="mb-4 flex items-start justify-between">
                <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${app.popular ? 'bg-primary-500/15 text-primary-400' : 'bg-white/5 text-slate-400'}`}>
                  {app.icon}
                </div>
                <div className="text-right">
                  <span className="font-display text-2xl font-bold text-white">{app.price}</span>
                  <span className="text-sm text-slate-400">€</span>
                  <p className="text-[11px] text-slate-500">instalación</p>
                </div>
              </div>
              <h3 className="font-display text-lg font-bold text-white">{app.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{app.desc}</p>
              <button
                onClick={() => handleHire(app.id)}
                className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold transition-all ${
                  checkout === app.id
                    ? 'bg-success-500/15 text-success-500'
                    : 'border border-white/15 text-slate-200 hover:bg-white/5 hover:border-primary-500/40 hover:text-primary-300'
                }`}
              >
                {checkout === app.id ? (
                  <><Check className="h-4 w-4" /> Solicitud enviada</>
                ) : (
                  <>Contratar instalación <ArrowRight className="h-4 w-4" /></>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Included in all installations */}
        <div className="mt-16 rounded-2xl glass p-8 lg:p-10">
          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary-500/15 text-primary-400">
              <Wrench className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-xl font-bold text-white">Todas las instalaciones incluyen</h3>
              <p className="text-sm text-slate-400">Sin sorpresas: cada servicio se entrega listo para usar.</p>
            </div>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {includedInAll.map((item) => (
              <div key={item} className="flex items-start gap-2.5 rounded-xl bg-white/[0.03] p-3.5">
                <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-success-500" />
                <span className="text-sm text-slate-300">{item}</span>
              </div>
            ))}
          </div>
          <p className="mt-6 border-t border-white/10 pt-5 text-center text-sm text-slate-500">
            ¿Necesitas varias aplicaciones? <a href="#support" className="font-medium text-primary-400 hover:underline">Pide un presupuesto combinado</a> y te aplicamos descuento por pack.
          </p>
        </div>

        {/* Maintenance plan banner */}
        <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border border-primary-500/25 bg-gradient-to-r from-primary-500/15 via-ink-800/60 to-transparent p-8 sm:flex-row">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary-500/15 text-primary-400">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-lg font-bold text-white">Mantenimiento continuo — 29 €/mes</h3>
              <p className="text-sm text-slate-400">Monitorización 24/7, actualizaciones mensuales y soporte prioritario para todos tus servicios autoalojados.</p>
            </div>
          </div>
          <a
            href="#support"
            className="flex flex-shrink-0 items-center gap-2 rounded-xl bg-primary-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:bg-primary-400"
          >
            Activar mantenimiento <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
