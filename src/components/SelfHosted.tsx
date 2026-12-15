import { useEffect, useState } from 'react';
import {
  Check, Cloud, ShieldCheck, FileText, MessageSquare, Images, Server, Lock,
  HardDrive, Workflow, Database, Globe, ArrowRight, Wrench, X, Cpu, MemoryStick,
  HardDriveDownload, Clock, ListChecks, Info,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading';

type SelfHostedApp = {
  id: string;
  name: string;
  icon: React.ReactNode;
  desc: string;
  price: number;
  popular?: boolean;
  installTime: string;
  requirements: string[];
  techSpecs: string[];
};

const selfHostedApps: SelfHostedApp[] = [
  {
    id: 'nextcloud',
    name: 'Nube privada (Nextcloud)',
    icon: <Cloud className="h-5 w-5" />,
    desc: 'Tu propio Google Drive: archivos, calendario, contactos y ofimática en tus servidores.',
    price: 199,
    popular: true,
    installTime: '3 - 4 horas',
    requirements: [
      'Servidor con 4 GB RAM mínimos (8 GB recomendados)',
      '50 GB de almacenamiento libres (según usuarios)',
      'Conexión a internet estable con puerto 443 abierto',
      'Dominio propio para acceso externo (opcional)',
    ],
    techSpecs: [
      'Sincronización de archivos multiplataforma',
      'Calendario y contactos compartidos (CalDAV/CardDAV)',
      'Compartición de carpetas con permisos por usuario',
      'Aplicaciones móviles y de escritorio',
      'Cifrado en tránsito TLS 1.3',
      'Hasta 50 cuentas de usuario incluidas',
    ],
  },
  {
    id: 'vaultwarden',
    name: 'Gestor de contraseñas (Vaultwarden)',
    icon: <Lock className="h-5 w-5" />,
    desc: 'Bóveda de contraseñas compartida para tu equipo, compatible con móviles y navegadores.',
    price: 99,
    installTime: '1 - 2 horas',
    requirements: [
      'Servidor con 1 GB RAM mínimos',
      '10 GB de almacenamiento libres',
      'Dominio o subdominio para acceso HTTPS',
    ],
    techSpecs: [
      'Compatible con apps de Bitwarden (móvil y navegador)',
      'Bóvedas compartidas para equipos',
      'Verificación en dos pasos (TOTP)',
      'Exportación e importación de contraseñas',
      'Cifrado AES-256 de extremo a extremo',
      'Usuarios ilimitados',
    ],
  },
  {
    id: 'onlyoffice',
    name: 'Ofimática online (OnlyOffice)',
    icon: <FileText className="h-5 w-5" />,
    desc: 'Editor de documentos, hojas de cálculo y presentaciones integrado en tu nube.',
    price: 149,
    installTime: '2 - 3 horas',
    requirements: [
      'Servidor con 4 GB RAM mínimos',
      '40 GB de almacenamiento libres',
      'Integración con Nextcloud o servidor de archivos',
    ],
    techSpecs: [
      'Edición colaborativa en tiempo real',
      'Compatibilidad con formatos de Microsoft Office',
      'Documentos, hojas de cálculo y presentaciones',
      'Coedición multiusuario simultánea',
      'Control de versiones de documentos',
    ],
  },
  {
    id: 'matrix',
    name: 'Mensajería corporativa (Matrix)',
    icon: <MessageSquare className="h-5 w-5" />,
    desc: 'Chat y videollamadas interno, alternativa a Slack o WhatsApp para tu empresa.',
    price: 129,
    installTime: '2 - 3 horas',
    requirements: [
      'Servidor con 2 GB RAM mínimos',
      '20 GB de almacenamiento libres',
      'Puerto 8448 abierto para federación (opcional)',
    ],
    techSpecs: [
      'Canales, grupos y mensajes directos',
      'Videollamadas y compartir pantalla',
      'Envío de archivos y adjuntos',
      'Aplicaciones móviles y de escritorio',
      'Historial completo de mensajes en tu servidor',
    ],
  },
  {
    id: 'immich',
    name: 'Galería de fotos (Immich)',
    icon: <Images className="h-5 w-5" />,
    desc: 'Copia de seguridad automática de fotos y vídeos de todos los móviles de tu equipo.',
    price: 89,
    installTime: '1 - 2 horas',
    requirements: [
      'Servidor con 2 GB RAM mínimos (4 GB con IA)',
      'Almacenamiento según biblioteca de fotos',
      'Machine learning opcional requiere más recursos',
    ],
    techSpecs: [
      'Copia automática desde móvil (iOS y Android)',
      'Reconocimiento facial y de objetos (opcional)',
      'Galería web estilo Google Photos',
      'Álbumes compartidos entre usuarios',
      'Detección de duplicados',
    ],
  },
  {
    id: 'pihole',
    name: 'Bloqueo de publicidad (Pi-hole)',
    icon: <ShieldCheck className="h-5 w-5" />,
    desc: 'Filtro de anuncios y rastreadores para toda tu red de oficina o tienda.',
    price: 79,
    installTime: '1 hora',
    requirements: [
      'Raspberry Pi o servidor con 512 MB RAM',
      'Acceso al router para configurar DNS',
      'IP fija local en el dispositivo',
    ],
    techSpecs: [
      'Bloqueo de anuncios para toda la red',
      'Panel de estadísticas en tiempo real',
      'Listas de bloqueo personalizables',
      'Reglas por dispositivo',
      'Consumo energético mínimo',
    ],
  },
  {
    id: 'monitoring',
    name: 'Monitorización (Uptime Kuma)',
    icon: <Server className="h-5 w-5" />,
    desc: 'Panel de estado de tus servicios y avisos automáticos si algo se cae.',
    price: 69,
    installTime: '1 hora',
    requirements: [
      'Servidor con 1 GB RAM mínimos',
      '5 GB de almacenamiento libres',
      'Acceso a los servicios que se van a monitorizar',
    ],
    techSpecs: [
      'Monitorización HTTP, ping, puertos y DNS',
      'Avisos por email, Telegram o webhook',
      'Página de estado pública personalizable',
      'Historial de disponibilidad y certificados SSL',
      'Notificaciones de caducidad de dominios',
    ],
  },
  {
    id: 'n8n',
    name: 'Automatización (n8n)',
    icon: <Workflow className="h-5 w-5" />,
    desc: 'Automatiza tareas repetitivas entre tus aplicaciones sin depender de terceros.',
    price: 119,
    installTime: '2 horas',
    requirements: [
      'Servidor con 2 GB RAM mínimos',
      '20 GB de almacenamiento libres',
      'Acceso a las APIs de las apps a automatizar',
    ],
    techSpecs: [
      'Más de 400 integraciones disponibles',
      'Editor visual de flujos de trabajo',
      'Ejecución programada o por eventos',
      'Gestión de credenciales segura',
      'Flujos ilimitados',
    ],
  },
  {
    id: 'database',
    name: 'Base de datos gestionada',
    icon: <Database className="h-5 w-5" />,
    desc: 'PostgreSQL o MySQL dedicados, con backups diarios y acceso restringido.',
    price: 139,
    installTime: '2 - 3 horas',
    requirements: [
      'Servidor con 4 GB RAM mínimos',
      '50 GB de almacenamiento SSD recomendado',
      'Solo acceso interno o por VPN (recomendado)',
    ],
    techSpecs: [
      'PostgreSQL o MySQL según preferencia',
      'Backups diarios con retención configurable',
      'Usuarios y permisos por base de datos',
      'Monitorización de rendimiento',
      'Réplica opcional para alta disponibilidad',
    ],
  },
  {
    id: 'web',
    name: 'Hosting web propio',
    icon: <Globe className="h-5 w-5" />,
    desc: 'Servidor para tus páginas web con SSL, dominio y panel de gestión sencillo.',
    price: 109,
    installTime: '2 horas',
    requirements: [
      'Servidor con 2 GB RAM mínimos',
      '30 GB de almacenamiento libres',
      'Dominio apuntando al servidor',
    ],
    techSpecs: [
      'Nginx con caché optimizada',
      'Certificados SSL automáticos (Let\u00B4s Encrypt)',
      'Panel de gestión de sitios sencillo',
      'Certificados SSL automáticos (Let\u00B4s Encrypt)',
      'Soporte PHP, Node.js y sitios estáticos',
      'Estadísticas de visitas incluidas',
    ],
  },
  {
    id: 'nas',
    name: 'NAS y backups centralizados',
    icon: <HardDrive className="h-5 w-5" />,
    desc: 'Almacenamiento en red para todos los equipos con copias de seguridad automáticas.',
    price: 159,
    installTime: '3 - 4 horas',
    requirements: [
      'Dispositivo NAS o servidor con discos dedicados',
      '2 GB RAM mínimos',
      'Red gigabit recomendada',
    ],
    techSpecs: [
      'Configuración RAID según discos disponibles',
      'Copias de seguridad automáticas de todos los PC',
      'Acceso desde Windows, Mac y Linux',
      'Usuarios y cuotas de espacio',
      'Acceso remoto seguro opcional',
    ],
  },
  {
    id: 'vpn',
    name: 'Red privada (VPN)',
    icon: <Lock className="h-5 w-5" />,
    desc: 'Acceso seguro a la red de tu oficina desde cualquier lugar del mundo.',
    price: 79,
    installTime: '1 - 2 horas',
    requirements: [
      'Servidor o router compatible con 1 GB RAM',
      'Puerto UDP abierto en el router',
      'Router con redirección de puertos',
    ],
    techSpecs: [
      'WireGuard o OpenVPN según necesidad',
      'Perfiles por empleado con clave propia',
      'Apps para móvil y ordenador',
      'Cifrado de nivel militar (ChaCha20)',
      'Revocación inmediata de accesos',
    ],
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
  const [detailApp, setDetailApp] = useState<SelfHostedApp | null>(null);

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
              onClick={() => setDetailApp(app)}
              className={`relative flex cursor-pointer flex-col rounded-2xl p-6 transition-all ${
                app.popular
                  ? 'glass border-2 border-primary-500/40 shadow-xl shadow-primary-900/20 hover:border-primary-500/60'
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
                onClick={(e) => { e.stopPropagation(); handleHire(app.id); }}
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

        {detailApp && (
          <AppDetailModal app={detailApp} onClose={() => setDetailApp(null)} onHire={handleHire} />
        )}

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

function AppDetailModal({
  app,
  onClose,
  onHire,
}: {
  app: SelfHostedApp;
  onClose: () => void;
  onHire: (appId: string) => void;
}) {
  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleHireClick = () => {
    onHire(app.id);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-2xl glass shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between border-b border-white/10 bg-ink-900/80 px-6 py-5 backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/15 text-primary-400">
              {app.icon}
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-white">{app.name}</h2>
              <p className="text-xs text-slate-400">Servicio autoalojado</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white transition-colors"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5">
          {/* Price + install time */}
          <div className="mb-6 grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/10 bg-ink-900/60 p-4 text-center">
              <p className="text-xs text-slate-500">Instalación</p>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                {app.price} €
              </p>
            </div>
            <div className="flex flex-col items-center justify-center rounded-xl border border-primary-500/25 bg-primary-500/10 p-4 text-center">
              <p className="flex items-center gap-1.5 text-xs text-slate-400">
                <Clock className="h-3.5 w-3.5" /> Tiempo estimado
              </p>
              <p className="mt-1 font-display text-base font-bold text-primary-300">
                {app.installTime}
              </p>
            </div>
          </div>

          {/* Requirements */}
          <div className="mb-6">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
              <Info className="h-4 w-4 text-warning-500" />
              Requisitos previos
            </h3>
            <ul className="space-y-2">
              {app.requirements.map((r) => (
                <li key={r} className="flex items-start gap-2.5 rounded-lg bg-white/[0.03] p-3 text-sm text-slate-300">
                  <Cpu className="mt-0.5 h-4 w-4 flex-shrink-0 text-warning-500" />
                  {r}
                </li>
              ))}
            </ul>
          </div>

          {/* Technical specs */}
          <div className="mb-2">
            <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-slate-500">
              <ListChecks className="h-4 w-4 text-primary-400" />
              Características técnicas
            </h3>
            <ul className="space-y-2">
              {app.techSpecs.map((s) => (
                <li key={s} className="flex items-start gap-2.5 rounded-lg bg-primary-500/5 p-3 text-sm text-slate-300">
                  <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-success-500" />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-white/10 px-6 py-4">
          <button
            onClick={handleHireClick}
            className="btn-primary w-full"
          >
            Contratar instalación por {app.price} € <ArrowRight className="h-4 w-4" />
          </button>
          <p className="mt-2 text-center text-xs text-slate-500">
            Un técnico certificado se pondrá en contacto contigo para programar la instalación.
          </p>
        </div>
      </div>
    </div>
  );
}
