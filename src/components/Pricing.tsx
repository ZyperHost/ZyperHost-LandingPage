import { useState, useEffect } from 'react';
import {
  Check, Crown, Rocket, Building2, Gamepad2, Swords, Shield,
  X, Cpu, MemoryStick, Users, ArrowRight, Loader2, Globe, Zap, Calendar, Tag,
  HardDrive, Database, Cloud, Lock, Server, Sparkles, Trees, Flame, Trophy, Wand2,
  Download, Copy, ClipboardCheck, Mail, Wrench, Network, HardDriveDownload
} from 'lucide-react';
import { SectionHeading } from './SectionHeading';

type Plan = {
  name: string;
  icon: React.ReactNode;
  monthly: number;
  annual: number;
  desc: string;
  features: string[];
  cta: string;
  popular?: boolean;
  isGame?: boolean;
  onSite?: boolean;
  unit?: string;
  maxSlots?: number;
  baseRam?: number;
  maxExtraRam?: number;
  ramStep?: number;
};

type GameType = {
  id: string;
  name: string;
  icon: string;
  defaultSlots: number;
  ramPerSlot: number;
};

const gameTypes: GameType[] = [
  { id: 'minecraft', name: 'Minecraft Java', icon: '⛏️', defaultSlots: 20, ramPerSlot: 0.15 },
  { id: 'rust', name: 'Rust', icon: '🔧', defaultSlots: 50, ramPerSlot: 0.25 },
  { id: 'cs2', name: 'Counter-Strike 2', icon: '🎯', defaultSlots: 32, ramPerSlot: 0.2 },
  { id: 'ark', name: 'ARK: Survival', icon: '🦖', defaultSlots: 30, ramPerSlot: 0.3 },
  { id: 'palworld', name: 'Palworld', icon: '🐾', defaultSlots: 32, ramPerSlot: 0.3 },
  { id: 'valheim', name: 'Valheim', icon: '⚔️', defaultSlots: 16, ramPerSlot: 0.2 },
  { id: 'terraria', name: 'Terraria', icon: '🌳', defaultSlots: 16, ramPerSlot: 0.1 },
  { id: 'gmod', name: 'Garry\'s Mod', icon: '🎮', defaultSlots: 24, ramPerSlot: 0.15 },
];

const ramPricePerGb = 1.50;
const slotPricePerSlot = 0.25;

type Region = {
  id: string;
  name: string;
  locations: string[];
  ping: string;
  popular?: boolean;
};

const regions: Region[] = [
  { id: 'eu-west', name: 'Europa', locations: ['Madrid', 'Frankfurt', 'Ámsterdam'], ping: '5-15 ms', popular: true },
  { id: 'na-east', name: 'Norteamérica', locations: ['Nueva York', 'Dallas', 'Los Ángeles'], ping: '15-40 ms' },
  { id: 'asia', name: 'Asia-Pacífico', locations: ['Singapur', 'Tokio', 'Sídney'], ping: '40-80 ms' },
  { id: 'sa', name: 'Sudamérica', locations: ['São Paulo', 'Buenos Aires'], ping: '20-50 ms' },
];

const plans: Plan[] = [
  {
    name: 'Starter',
    icon: <Rocket className="h-5 w-5" />,
    monthly: 3.99,
    annual: 2.99,
    desc: 'Perfecto para blogs y sitios personales que empiezan su viaje online.',
    features: [
      '1 sitio web',
      '10 GB SSD NVMe',
      'Tráfico ilimitado',
      'SSL gratuito',
      '1 cuenta de correo',
      'Backups semanales',
      'Soporte por chat',
    ],
    cta: 'Empezar gratis',
  },
  {
    name: 'Business',
    icon: <Crown className="h-5 w-5" />,
    monthly: 8.99,
    annual: 6.99,
    desc: 'Para pymes y tiendas online que necesitan más recursos y soporte prioritario.',
    features: [
      'Hasta 10 sitios web',
      '50 GB SSD NVMe',
      'Tráfico ilimitado',
      'SSL wildcard gratuito',
      'Cuentas de correo ilimitadas',
      'Backups diarios',
      'Soporte prioritario 24/7',
      'CDN incluido',
      'WordPress optimizado',
    ],
    cta: 'Elegir Business',
    popular: true,
  },
  {
    name: 'Enterprise',
    icon: <Building2 className="h-5 w-5" />,
    monthly: 24.99,
    annual: 19.99,
    desc: 'Infraestructura dedicada para alto tráfico y aplicaciones críticas.',
    features: [
      'Sitios ilimitados',
      '200 GB SSD NVMe',
      'Tráfico ilimitado',
      'SSL EV gratuito',
      'Cuentas de correo ilimitadas',
      'Backups cada 6 horas',
      'Soporte VIP dedicado',
      'CDN premium + WAF',
      'Recursos aislados',
      'SLA 99.99%',
    ],
    cta: 'Contactar ventas',
  },
];

const gamePlans: Plan[] = [
  {
    name: 'Starter Gaming',
    icon: <Gamepad2 className="h-5 w-5" />,
    monthly: 5.99,
    annual: 4.49,
    desc: 'Para servidores pequeños de Minecraft y amigos. Empieza a jugar en minutos.',
    features: [
      'Hasta 10 jugadores',
      '4 GB RAM DDR5',
      '2 vCPU Ryzen 7950X3D',
      '50 GB SSD NVMe',
      'Anti-DDoS incluido',
      'Instalación con 1 clic',
      'Mods y plugins soportados',
      'Soporte por chat',
    ],
    cta: 'Crear servidor',
    isGame: true,
    maxSlots: 10,
    baseRam: 4,
    maxExtraRam: 4,
    ramStep: 2,
  },
  {
    name: 'Pro Gaming',
    icon: <Swords className="h-5 w-5" />,
    monthly: 14.99,
    annual: 11.49,
    desc: 'Servidores de alto rendimiento para comunidades activas y múltiples juegos.',
    features: [
      'Hasta 80 jugadores',
      '12 GB RAM DDR5',
      '6 vCPU Ryzen 7950X3D',
      '100 GB SSD NVMe',
      'Anti-DDoS avanzado',
      'Soporte multi-juego (Minecraft, Rust, CS2, ARK)',
      'Subdominio personalizado',
      'Backups diarios automáticos',
      'Soporte prioritario 24/7',
    ],
    cta: 'Elegir Pro Gaming',
    popular: true,
    isGame: true,
    maxSlots: 80,
    baseRam: 12,
    maxExtraRam: 16,
    ramStep: 4,
  },
  {
    name: 'Ultimate Gaming',
    icon: <Shield className="h-5 w-5" />,
    monthly: 34.99,
    annual: 27.49,
    desc: 'Máximo rendimiento para grandes comunidades, torneos y servidores modded pesados.',
    features: [
      'Jugadores ilimitados',
      '32 GB RAM DDR5',
      '12 vCPU Ryzen 7950X3D',
      '250 GB SSD NVMe',
      'Anti-DDoS premium + filtrado L7',
      'Soporte para cualquier juego',
      'Dominio propio + SSL',
      'Backups cada 6 horas',
      'Recursos dedicados aislados',
      'SLA 99.99% uptime',
    ],
    cta: 'Contactar ventas',
    isGame: true,
    maxSlots: 200,
    baseRam: 32,
    maxExtraRam: 64,
    ramStep: 8,
  },
];

const onSitePlans: Plan[] = [
  {
    name: 'Visita Técnica',
    icon: <Wrench className="h-5 w-5" />,
    monthly: 39,
    annual: 39,
    desc: 'Un técnico acude a tu tienda o domicilio para diagnosticar y reparar tus equipos.',
    features: [
      'Visita presencial (hasta 2 horas)',
      'Diagnóstico y reparación de PC y portátiles',
      'Eliminación de virus y optimización',
      'Instalación de software y periféricos',
      'Copia de seguridad básica incluida',
      'Sin coste de desplazamiento en la ciudad',
    ],
    cta: 'Reservar visita',
    onSite: true,
    unit: '/servicio',
  },
  {
    name: 'Red Empresarial',
    icon: <Network className="h-5 w-5" />,
    monthly: 449,
    annual: 449,
    desc: 'Montaje completo de red para tiendas y oficinas por un técnico certificado.',
    features: [
      'Instalación de router, switch y puntos de acceso Wi-Fi',
      'Cableado Ethernet Cat6 ordenado y certificado',
      'Red Wi-Fi para clientes aislada de la interna',
      'Cortafuegos y protección de la red',
      'Informe completo de la instalación',
      '2 semanas de soporte post-instalación',
    ],
    cta: 'Pedir presupuesto',
    onSite: true,
    unit: '/proyecto',
    popular: true,
  },
  {
    name: 'Servidor in situ',
    icon: <HardDriveDownload className="h-5 w-5" />,
    monthly: 899,
    annual: 899,
    desc: 'Instalación y configuración de un servidor físico en tus propias instalaciones.',
    features: [
      'Montaje y puesta en marcha del servidor',
      'Instalación de sistema operativo y servicios',
      'Copias de seguridad automáticas configuradas',
      'Acceso remoto seguro para mantenimiento',
      'Formación al personal de tu equipo',
      '3 meses de mantenimiento remoto incluido',
    ],
    cta: 'Contactar ventas',
    onSite: true,
    unit: '/proyecto',
  },
];

type Preset = {
  id: string;
  name: string;
  icon: React.ReactNode;
  desc: string;
  gameId: string;
  slots: number;
  extraRam: number;
  regionId: string;
};

const serverPresets: Preset[] = [
  {
    id: 'survival',
    name: 'Survival',
    icon: <Trees className="h-4 w-4" />,
    desc: 'Minecraft vanilla con amigos',
    gameId: 'minecraft',
    slots: 20,
    extraRam: 0,
    regionId: 'eu-west',
  },
  {
    id: 'modded',
    name: 'Modded',
    icon: <Wand2 className="h-4 w-4" />,
    desc: 'Mods pesados, muchos plugins',
    gameId: 'minecraft',
    slots: 40,
    extraRam: 8,
    regionId: 'eu-west',
  },
  {
    id: 'competitive',
    name: 'Competitivo',
    icon: <Trophy className="h-4 w-4" />,
    desc: 'CS2 con baja latencia',
    gameId: 'cs2',
    slots: 32,
    extraRam: 4,
    regionId: 'eu-west',
  },
  {
    id: 'hardcore',
    name: 'Hardcore',
    icon: <Flame className="h-4 w-4" />,
    desc: 'Rust con gran comunidad',
    gameId: 'rust',
    slots: 80,
    extraRam: 12,
    regionId: 'eu-west',
  },
];

type PromoCode = {
  code: string;
  label: string;
  type: 'percent' | 'fixed';
  value: number;
  minMonths?: number;
};

const promoCodes: PromoCode[] = [
  { code: 'ZYPER10',   label: '10% de descuento',           type: 'percent', value: 10 },
  { code: 'GAMER20',   label: '20% de descuento gaming',    type: 'percent', value: 20 },
  { code: 'WELCOME5',  label: '5€ de descuento primer mes', type: 'fixed',   value: 5,  minMonths: 1 },
  { code: 'BLACKFRI',  label: '30% Black Friday',           type: 'percent', value: 30 },
  { code: 'ANNUAL15',  label: '15% extra en planes anuales', type: 'percent', value: 15, minMonths: 12 },
];

type AppliedPromo = {
  code: string;
  label: string;
  type: 'percent' | 'fixed';
  value: number;
};

type BillingCycle = 'monthly' | 'quarterly' | 'yearly';

type CycleConfig = {
  id: BillingCycle;
  label: string;
  shortLabel: string;
  months: number;
  discount: number;
  badge?: string;
};

const billingCycles: CycleConfig[] = [
  { id: 'monthly',   label: 'Mensual',   shortLabel: 'mes',   months: 1,  discount: 0,    badge: undefined },
  { id: 'quarterly', label: 'Trimestral', shortLabel: 'trimestre', months: 3,  discount: 0.10, badge: 'Ahorra 10%' },
  { id: 'yearly',    label: 'Anual',     shortLabel: 'año',     months: 12, discount: 0.25, badge: 'Ahorra 25%' },
];

type PricingTab = 'hosting' | 'games' | 'onsite';

export function Pricing() {
  const [annual, setAnnual] = useState(true);
  const [tab, setTab] = useState<PricingTab>('hosting');
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  const activePlans = tab === 'hosting' ? plans : tab === 'games' ? gamePlans : onSitePlans;

  const handlePlanClick = (plan: Plan) => {
    if (plan.isGame) {
      setSelectedPlan(plan);
    } else {
      window.location.hash = '#support';
    }
  };

  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      <div className="absolute inset-0 -z-10 grid-bg opacity-20" />
      <div className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Precios"
          title="Planes simples y transparentes"
          subtitle="Sin costes ocultos ni contratos forzosos. Cambia o cancela tu plan cuando quieras."
        />

        {/* Tab switcher */}
        <div className="mt-8 flex justify-center">
          <div className="flex gap-1 rounded-xl bg-ink-800/60 p-1">
            <button
              onClick={() => setTab('hosting')}
              className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${
                tab === 'hosting' ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Rocket className="h-4 w-4" />
              Hosting Web
            </button>
            <button
              onClick={() => setTab('games')}
              className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${
                tab === 'games' ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Gamepad2 className="h-4 w-4" />
              Servidores Gaming
            </button>
            <button
              onClick={() => setTab('onsite')}
              className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${
                tab === 'onsite' ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/20' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Wrench className="h-4 w-4" />
              Servicios Presenciales
            </button>
          </div>
        </div>

        {tab !== 'onsite' && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <span className={`text-sm font-medium ${!annual ? 'text-white' : 'text-slate-500'}`}>Mensual</span>
          <button
            onClick={() => setAnnual(!annual)}
            className="relative h-7 w-14 rounded-full bg-ink-700 transition-colors"
            aria-label="Cambiar facturación"
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-primary-500 shadow-lg transition-all ${
                annual ? 'left-8' : 'left-1'
              }`}
            />
          </button>
          <span className={`text-sm font-medium ${annual ? 'text-white' : 'text-slate-500'}`}>
            Anual
            <span className="ml-2 rounded-full bg-success-500/15 px-2 py-0.5 text-xs text-success-500">Ahorra 25%</span>
          </span>
        </div>
        )}

        {tab === 'onsite' && (
          <p className="mt-8 text-center text-sm text-slate-400">
            Un técnico certificado de ZyperHost acude a tu tienda u oficina para montar y configurar todo lo que necesitas.
          </p>
        )}

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {activePlans.map((plan) => (
            <PlanCard key={`${tab}-${plan.name}`} plan={plan} annual={annual} onClick={() => handlePlanClick(plan)} />
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-slate-500">
          Todos los precios incluyen IVA. Garantía de devolución de 30 días sin preguntas.
        </p>
      </div>

      {selectedPlan && selectedPlan.isGame && (
        <GameServerModal
          plan={selectedPlan}
          annual={annual}
          onClose={() => setSelectedPlan(null)}
        />
      )}
    </section>
  );
}

function PlanCard({ plan, annual, onClick }: { plan: Plan; annual: boolean; onClick: () => void }) {
  const price = plan.onSite ? plan.monthly : annual ? plan.annual : plan.monthly;
  const unit = plan.unit ?? '/mes';

  return (
    <div
      className={`relative rounded-2xl p-7 transition-all ${
        plan.popular
          ? 'glass border-2 border-primary-500/40 shadow-2xl shadow-primary-900/30 lg:scale-105'
          : 'glass hover:border-white/20'
      }`}
    >
      {plan.popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500 px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-lg">
          Más elegido
        </span>
      )}

      <div className="mb-5 flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${plan.popular ? 'bg-primary-500/15 text-primary-400' : 'bg-white/5 text-slate-400'}`}>
          {plan.icon}
        </div>
        <h3 className="font-display text-xl font-bold text-white">{plan.name}</h3>
      </div>

      <p className="text-sm text-slate-400 min-h-[40px]">{plan.desc}</p>

      <div className="mt-5 flex items-end gap-1">
        <span className="font-display text-4xl font-bold text-white">{price.toFixed(2).replace('.', ',')}</span>
        <span className="text-lg text-slate-400">€</span>
        <span className="mb-1 text-sm text-slate-500">{unit}</span>
      </div>
      {!plan.onSite && annual && (
        <p className="mt-1 text-xs text-success-500">Facturado anualmente</p>
      )}

      <button
        onClick={onClick}
        className={`mt-6 block w-full rounded-xl py-3 text-center text-sm font-semibold transition-all ${
          plan.popular
            ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25 hover:bg-primary-400'
            : 'border border-white/15 text-slate-200 hover:bg-white/5'
        }`}
      >
        {plan.cta}
      </button>

      <ul className="mt-7 space-y-3">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-sm text-slate-300">
            <Check className={`mt-0.5 h-4 w-4 flex-shrink-0 ${plan.popular ? 'text-primary-400' : 'text-success-500'}`} />
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Game Server Configuration Modal ---------- */

function GameServerModal({ plan, annual: initialAnnual, onClose }: { plan: Plan; annual: boolean; onClose: () => void }) {
  const [gameId, setGameId] = useState(gameTypes[0].id);
  const [slots, setSlots] = useState(gameTypes[0].defaultSlots);
  const [extraRam, setExtraRam] = useState(0);
  const [regionId, setRegionId] = useState(regions[0].id);
  const [cycleId, setCycleId] = useState<BillingCycle>(initialAnnual ? 'yearly' : 'monthly');
  const [promoInput, setPromoInput] = useState('');
  const [promo, setPromo] = useState<AppliedPromo | null>(null);
  const [promoError, setPromoError] = useState('');
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [checkout, setCheckout] = useState<'idle' | 'loading' | 'done'>('idle');
  const [copied, setCopied] = useState(false);
  const [showEmailInput, setShowEmailInput] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [emailError, setEmailError] = useState('');

  const game = gameTypes.find(g => g.id === gameId)!;
  const region = regions.find(r => r.id === regionId)!;
  const cycle = billingCycles.find(c => c.id === cycleId)!;
  const maxSlots = plan.maxSlots ?? 20;
  const baseRam = plan.baseRam ?? 4;
  const maxExtraRam = plan.maxExtraRam ?? 4;
  const ramStep = plan.ramStep ?? 2;

  const applyPromo = () => {
    const normalized = promoInput.trim().toUpperCase();
    if (!normalized) {
      setPromoError('Introduce un código.');
      setPromo(null);
      return;
    }
    const found = promoCodes.find(p => p.code === normalized);
    if (!found) {
      setPromoError('Código no válido o expirado.');
      setPromo(null);
      return;
    }
    if (found.minMonths && cycle.months < found.minMonths) {
      setPromoError(`Requiere facturación ${found.minMonths === 12 ? 'anual' : 'de al menos ' + found.minMonths + ' meses'}.`);
      setPromo(null);
      return;
    }
    setPromo({ code: found.code, label: found.label, type: found.type, value: found.value });
    setPromoError('');
  };

  const removePromo = () => {
    setPromo(null);
    setPromoInput('');
    setPromoError('');
  };

  const applyPreset = (preset: Preset) => {
    setActivePreset(preset.id);
    setGameId(preset.gameId);
    setSlots(Math.min(preset.slots, maxSlots));
    // Clamp extraRam to plan limits and step boundaries
    const clampedRam = Math.min(preset.extraRam, maxExtraRam);
    const steppedRam = Math.round(clampedRam / ramStep) * ramStep;
    setExtraRam(steppedRam);
    setRegionId(preset.regionId);
  };

  // Clamp slots when switching game type
  useEffect(() => {
    const recommended = Math.min(game.defaultSlots, maxSlots);
    setSlots(recommended);
  }, [gameId]);

  // Clamp extraRam to valid step boundaries
  useEffect(() => {
    const clamped = Math.round(extraRam / ramStep) * ramStep;
    if (clamped !== extraRam) setExtraRam(clamped);
  }, [ramStep]);

  const baseMonthly = plan.monthly;
  const extraSlotCostMonthly = Math.max(0, slots - game.defaultSlots) * slotPricePerSlot;
  const extraRamCostMonthly = extraRam * ramPricePerGb;
  const monthlyTotal = baseMonthly + extraSlotCostMonthly + extraRamCostMonthly;
  const discountFactor = 1 - cycle.discount;
  const monthlyPriceAfterDiscount = monthlyTotal * discountFactor;
  const cycleTotalBeforePromo = monthlyPriceAfterDiscount * cycle.months;
  let promoDiscount = 0;
  if (promo) {
    if (promo.type === 'percent') {
      promoDiscount = cycleTotalBeforePromo * (promo.value / 100);
    } else {
      promoDiscount = Math.min(promo.value, cycleTotalBeforePromo);
    }
  }
  const cycleTotal = Math.max(0, cycleTotalBeforePromo - promoDiscount);

  // Recompute recommended RAM based on game + slots
  const recommendedRam = Math.ceil(slots * game.ramPerSlot);
  const totalRam = baseRam + extraRam;
  const ramWarning = recommendedRam > totalRam;

  // Derived feature checklist values
  const isStarter = plan.name.includes('Starter');
  const isPro = plan.name.includes('Pro');
  const isUltimate = plan.name.includes('Ultimate');
  const totalStorage = isStarter ? 50 : isPro ? 100 : 250;
  const ddosLevel = isStarter ? 'Anti-DDoS incluido' : isPro ? 'Anti-DDoS avanzado' : 'Anti-DDoS premium + filtrado L7';
  const backupFreq = isStarter ? 'Backups semanales' : isPro ? 'Backups diarios automáticos' : 'Backups cada 6 horas';
  const supportLevel = isStarter ? 'Soporte por chat' : isPro ? 'Soporte prioritario 24/7' : 'Soporte VIP dedicado';
  const modsSupported = true;
  const subdomainIncluded = !isStarter;
  const sslIncluded = isUltimate;
  const dedicatedResources = isUltimate;

  // Reset promo when cycle changes if it no longer qualifies
  useEffect(() => {
    if (promo) {
      const found = promoCodes.find(p => p.code === promo.code);
      if (found?.minMonths && cycle.months < found.minMonths) {
        setPromo(null);
        setPromoError('El código ya no aplica con este ciclo de facturación.');
      }
    }
  }, [cycleId]);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const handleCheckout = () => {
    setCheckout('loading');
    setTimeout(() => {
      setCheckout('done');
    }, 1500);
  };

  const generateSummary = () => {
    const vcpu = plan.features.find(f => f.includes('vCPU')) ?? '2 vCPU Ryzen 7950X3D';
    const lines: string[] = [
      '========================================',
      '   ZYPERHOST - Resumen de configuración',
      '========================================',
      '',
      `Plan:              ${plan.name}`,
      `Juego:             ${game.icon} ${game.name}`,
      `Jugadores:         ${slots} slots`,
      `RAM total:         ${totalRam} GB DDR5 (base ${baseRam} GB + ${extraRam} GB extra)`,
      `Procesador:        ${vcpu}`,
      `Almacenamiento:    ${totalStorage} GB SSD NVMe`,
      `Centro de datos:   ${region.name} · ${region.locations.join(', ')}`,
      `Latencia:          ${region.ping}`,
      `Ciclo de pago:     ${cycle.label} (${cycle.months} ${cycle.months === 1 ? 'mes' : 'meses'})`,
    ];

    if (activePreset) {
      const preset = serverPresets.find(p => p.id === activePreset);
      if (preset) lines.push(`Preset aplicado:   ${preset.name} - ${preset.desc}`);
    }

    if (cycle.discount > 0) {
      lines.push(`Descuento ciclo:   -${(cycle.discount * 100).toFixed(0)}%`);
    }

    lines.push('', '--- Precio ---', '');
    lines.push(`Plan base:         ${(baseMonthly * discountFactor * cycle.months).toFixed(2).replace('.', ',')}€`);
    if (extraSlotCostMonthly > 0) {
      lines.push(`Slots extra:       +${(extraSlotCostMonthly * discountFactor * cycle.months).toFixed(2).replace('.', ',')}€ (${slots - game.defaultSlots} slots)`);
    }
    if (extraRam > 0) {
      lines.push(`RAM extra:         +${(extraRamCostMonthly * discountFactor * cycle.months).toFixed(2).replace('.', ',')}€ (${extraRam} GB)`);
    }
    if (promo) {
      lines.push(`Código promo:      ${promo.code} (${promo.label})`);
      lines.push(`Descuento promo:   -${promoDiscount.toFixed(2).replace('.', ',')}€`);
    }
    lines.push('');
    lines.push(`TOTAL:             ${cycleTotal.toFixed(2).replace('.', ',')}€ / ${cycle.shortLabel}`);
    lines.push(`Equivale a:        ${monthlyPriceAfterDiscount.toFixed(2).replace('.', ',')}€ / mes`);

    lines.push('', '--- Incluye ---', '');
    lines.push(`Protección:        ${ddosLevel}`);
    lines.push(`Backups:           ${backupFreq}`);
    lines.push(`Soporte:           ${supportLevel}`);
    lines.push(`Mods y plugins:    ${modsSupported ? 'Soportados' : 'No soportados'}`);
    lines.push(subdomainIncluded ? `Subdominio:        Personalizado incluido` : `Subdominio:        No incluido`);
    lines.push(sslIncluded ? `SSL:               Dominio propio + SSL incluido` : `SSL:               No incluido`);
    lines.push(`Recursos:          ${dedicatedResources ? 'Dedicados aislados' : 'Compartidos'}`);
    lines.push(`SLA:               ${dedicatedResources ? '99.99% uptime' : '99.9% uptime'}`);
    lines.push(`Instalación:       1 clic, lista en minutos`);
    lines.push(`Permanencia:       Sin permanencia, cancela cuando quieras`);

    lines.push('', '========================================', `  Generado el ${new Date().toLocaleString('es-ES')}`, '========================================');

    return lines.join('\n');
  };

  const handleCopy = async () => {
    const text = generateSummary();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // ignore
      }
      document.body.removeChild(textarea);
    }
  };

  const handleEmail = () => {
    const email = emailInput.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError('Introduce un email válido.');
      return;
    }
    setEmailError('');
    const subject = `ZyperHost - Resumen de tu configuración (${plan.name})`;
    const body = generateSummary();
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setShowEmailInput(false);
    setEmailInput('');
  };

  const handleDownload = () => {
    const text = generateSummary();
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const safeGame = game.name.toLowerCase().replace(/[^a-z0-9]/g, '-');
    link.download = `zyperhost-${plan.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}-${safeGame}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (checkout === 'done') {
    return (
      <ModalShell onClose={onClose}>
        <div className="flex flex-col items-center py-8 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-success-500/15 text-success-500">
            <Check className="h-8 w-8" />
          </div>
          <h3 className="mt-5 font-display text-2xl font-bold text-white">¡Servidor configurado!</h3>
          <p className="mt-2 max-w-sm text-sm text-slate-400">
            Tu servidor de <span className="text-white font-medium">{game.name}</span> con {slots} jugadores
            y {totalRam} GB RAM en <span className="text-white font-medium">{region.name}</span> está listo
            para desplegarse. Recibirás los datos de acceso por email en minutos.
          </p>
          <div className="mt-6 w-full rounded-xl border border-white/10 bg-ink-900/60 p-4 text-left">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">Plan base</span>
              <span className="text-white font-medium">{plan.name}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-slate-400">Juego</span>
              <span className="text-white font-medium">{game.icon} {game.name}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-slate-400">Jugadores</span>
              <span className="text-white font-medium">{slots} slots</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-slate-400">RAM total</span>
              <span className="text-white font-medium">{totalRam} GB DDR5</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-slate-400">Región</span>
              <span className="text-white font-medium">{region.name} · {region.locations[0]}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-slate-400">Facturación</span>
              <span className="text-white font-medium">{cycle.label}</span>
            </div>
            {promo && (
              <div className="mt-2 flex items-center justify-between text-sm">
                <span className="text-slate-400">Código promocional</span>
                <span className="text-success-500 font-medium">{promo.code} · {promo.label}</span>
              </div>
            )}
            <div className="mt-3 border-t border-white/10 pt-3 flex items-center justify-between">
              <span className="text-sm font-medium text-slate-300">Total {cycle.shortLabel}</span>
              <span className="font-display text-lg font-bold text-primary-400">
                {cycleTotal.toFixed(2).replace('.', ',')}€
                <span className="text-xs text-slate-500 font-normal"> /{cycle.shortLabel}</span>
              </span>
            </div>
          </div>
          <button onClick={onClose} className="btn-primary mt-6 w-full">Volver a la página</button>
        </div>
      </ModalShell>
    );
  }

  return (
    <ModalShell onClose={onClose}>
      {/* Header */}
      <div className="flex items-start justify-between border-b border-white/10 px-6 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-500/15 text-primary-400">
            {plan.icon}
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white">Configura tu servidor</h2>
            <p className="text-xs text-slate-400">Plan {plan.name}</p>
          </div>
        </div>
        <button onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white transition-colors">
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Body */}
      <div className="max-h-[60vh] overflow-y-auto px-6 py-5">
        {/* Quick presets */}
        <div className="mb-6">
          <label className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-300">
            <Sparkles className="h-4 w-4 text-primary-400" />
            Configuraciones rápidas
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {serverPresets.map(p => {
              const isActive = activePreset === p.id;
              const game = gameTypes.find(g => g.id === p.gameId);
              return (
                <button
                  key={p.id}
                  onClick={() => applyPreset(p)}
                  className={`group flex flex-col items-start gap-1.5 rounded-xl border p-3 transition-all ${
                    isActive
                      ? 'border-primary-500/60 bg-primary-500/10 shadow-lg shadow-primary-500/10'
                      : 'border-white/10 bg-white/5 hover:border-primary-500/30 hover:bg-white/[0.07]'
                  }`}
                >
                  <div className={`flex h-8 w-8 items-center justify-center rounded-lg transition-colors ${
                    isActive ? 'bg-primary-500/20 text-primary-400' : 'bg-white/5 text-slate-400 group-hover:text-primary-400'
                  }`}>
                    {p.icon}
                  </div>
                  <span className={`text-sm font-semibold ${isActive ? 'text-white' : 'text-slate-300'}`}>
                    {p.name}
                  </span>
                  <span className="text-[11px] leading-tight text-slate-500">
                    {p.desc}
                  </span>
                  <span className="mt-0.5 text-[10px] text-slate-600">
                    {game?.icon} {p.slots} slots · +{p.extraRam} GB
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Game type selection */}
        <div className="mb-6">
          <label className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-300">
            <Gamepad2 className="h-4 w-4 text-primary-400" />
            Selecciona el juego
          </label>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {gameTypes.map(g => (
              <button
                key={g.id}
                onClick={() => { setGameId(g.id); setActivePreset(null); }}
                className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 transition-all ${
                  gameId === g.id
                    ? 'border-primary-500/50 bg-primary-500/10'
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <span className="text-2xl">{g.icon}</span>
                <span className={`text-xs font-medium text-center ${gameId === g.id ? 'text-white' : 'text-slate-400'}`}>
                  {g.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Slots selector */}
        <div className="mb-6">
          <div className="mb-3 flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
              <Users className="h-4 w-4 text-primary-400" />
              Número de jugadores (slots)
            </label>
            <span className="font-display text-lg font-bold text-white">{slots}</span>
          </div>
          <input
            type="range"
            min={2}
            max={maxSlots}
            step={1}
            value={slots}
            onChange={(e) => { setSlots(Number(e.target.value)); setActivePreset(null); }}
            className="w-full accent-primary-500"
          />
          <div className="mt-1.5 flex justify-between text-xs text-slate-500">
            <span>2</span>
            <span className={slots > game.defaultSlots ? 'text-warning-500' : 'text-slate-500'}>
              Recomendado: {game.defaultSlots}
            </span>
            <span>{maxSlots}</span>
          </div>
          {slots > game.defaultSlots && (
            <p className="mt-2 text-xs text-warning-500">
              +{(slots - game.defaultSlots)} slots extra · +{(extraSlotCostMonthly).toFixed(2)}€/mes
            </p>
          )}
        </div>

        {/* Extra RAM selector */}
        <div className="mb-6">
          <div className="mb-3 flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm font-medium text-slate-300">
              <MemoryStick className="h-4 w-4 text-primary-400" />
              RAM adicional
            </label>
            <span className="font-display text-lg font-bold text-white">+{extraRam} GB</span>
          </div>
          <input
            type="range"
            min={0}
            max={maxExtraRam}
            step={ramStep}
            value={extraRam}
            onChange={(e) => { setExtraRam(Number(e.target.value)); setActivePreset(null); }}
            className="w-full accent-primary-500"
          />
          <div className="mt-1.5 flex justify-between text-xs text-slate-500">
            <span>+0 GB</span>
            <span className="text-slate-500">Base: {baseRam} GB</span>
            <span>+{maxExtraRam} GB</span>
          </div>
          {extraRam > 0 && (
            <p className="mt-2 text-xs text-primary-400">
              +{extraRam} GB DDR5 · +{extraRamCostMonthly.toFixed(2)}€/mes
            </p>
          )}
          {ramWarning && (
            <div className="mt-3 flex items-start gap-2 rounded-lg border border-warning-500/20 bg-warning-500/10 px-3 py-2.5 text-xs text-warning-500">
              <Cpu className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
              <span>
                Recomendamos {recommendedRam} GB RAM para {slots} jugadores de {game.name}.
                Considera añadir {Math.max(ramStep, Math.ceil((recommendedRam - totalRam) / ramStep) * ramStep)} GB más.
              </span>
            </div>
          )}
        </div>

        {/* Data center location selector */}
        <div className="mb-6">
          <label className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-300">
            <Globe className="h-4 w-4 text-primary-400" />
            Centro de datos (región)
          </label>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {regions.map(r => (
              <button
                key={r.id}
                onClick={() => { setRegionId(r.id); setActivePreset(null); }}
                className={`flex flex-col gap-1.5 rounded-xl border p-3.5 text-left transition-all ${
                  regionId === r.id
                    ? 'border-primary-500/50 bg-primary-500/10'
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-semibold ${regionId === r.id ? 'text-white' : 'text-slate-300'}`}>
                    {r.name}
                  </span>
                  {r.popular && (
                    <span className="rounded-full bg-success-500/15 px-2 py-0.5 text-[10px] font-medium text-success-500">
                      Recomendado
                    </span>
                  )}
                </div>
                <span className="text-xs text-slate-500">{r.locations.join(' · ')}</span>
                <span className="flex items-center gap-1 text-xs text-slate-500">
                  <Zap className="h-3 w-3 text-accent-400" />
                  Latencia: {r.ping}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Billing cycle selector */}
        <div className="mb-6">
          <label className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-300">
            <Calendar className="h-4 w-4 text-primary-400" />
            Ciclo de facturación
          </label>
          <div className="grid grid-cols-3 gap-2">
            {billingCycles.map(c => (
              <button
                key={c.id}
                onClick={() => setCycleId(c.id)}
                className={`relative flex flex-col items-center gap-1 rounded-xl border p-3 transition-all ${
                  cycleId === c.id
                    ? 'border-primary-500/50 bg-primary-500/10'
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                {c.badge && (
                  <span className={`absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full px-2 py-0.5 text-[10px] font-bold whitespace-nowrap ${
                    cycleId === c.id
                      ? 'bg-success-500 text-white'
                      : 'bg-success-500/15 text-success-500'
                  }`}>
                    {c.badge}
                  </span>
                )}
                <span className={`text-sm font-semibold ${cycleId === c.id ? 'text-white' : 'text-slate-300'}`}>
                  {c.label}
                </span>
                <span className="text-xs text-slate-500">
                  {c.months === 1 ? 'Sin descuento' : `${c.months} meses`}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Promo code */}
        <div className="mb-6">
          <label className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-300">
            <Tag className="h-4 w-4 text-primary-400" />
            Código promocional
          </label>

          {promo ? (
            <div className="flex items-center justify-between rounded-xl border border-success-500/30 bg-success-500/10 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-success-500/15 text-success-500">
                  <Check className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-success-500">{promo.code}</p>
                  <p className="text-xs text-slate-400">{promo.label}</p>
                </div>
              </div>
              <button onClick={removePromo} className="rounded-lg p-1.5 text-slate-400 hover:bg-white/5 hover:text-white transition-colors">
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                type="text"
                value={promoInput}
                onChange={(e) => { setPromoInput(e.target.value); setPromoError(''); }}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); applyPromo(); } }}
                placeholder="Introduce tu código"
                className="flex-1 rounded-xl border border-white/10 bg-ink-900/60 px-4 py-2.5 text-sm uppercase tracking-wider text-slate-200 placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-600 focus:border-primary-500/50 focus:outline-none focus:ring-2 focus:ring-primary-500/15"
              />
              <button
                onClick={applyPromo}
                className="rounded-xl border border-white/15 px-4 py-2.5 text-sm font-semibold text-slate-200 hover:bg-white/5 transition-colors"
              >
                Aplicar
              </button>
            </div>
          )}

          {promoError && (
            <p className="mt-2 text-xs text-error-500">{promoError}</p>
          )}

          {!promo && !promoError && (
            <p className="mt-2 text-xs text-slate-500">
              Prueba: <button onClick={() => { setPromoInput('GAMER20'); }} className="font-mono text-primary-400 hover:underline">GAMER20</button>, <button onClick={() => { setPromoInput('WELCOME5'); }} className="font-mono text-primary-400 hover:underline">WELCOME5</button>
            </p>
          )}
        </div>

        {/* Summary */}
        <div className="rounded-xl border border-white/10 bg-ink-900/60 p-4">
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">Resumen</h4>
          <div className="space-y-2">
            <SummaryRow label={`Plan base (${cycle.shortLabel})`} value={`${(baseMonthly * discountFactor * cycle.months).toFixed(2).replace('.', ',')}€`} />
            {extraSlotCostMonthly > 0 && (
              <SummaryRow label={`+${slots - game.defaultSlots} slots extra`} value={`+${(extraSlotCostMonthly * discountFactor * cycle.months).toFixed(2).replace('.', ',')}€`} />
            )}
            {extraRam > 0 && (
              <SummaryRow label={`+${extraRam} GB RAM extra`} value={`+${(extraRamCostMonthly * discountFactor * cycle.months).toFixed(2).replace('.', ',')}€`} />
            )}
            <SummaryRow label="RAM total" value={`${totalRam} GB DDR5`} noPrice />
            <SummaryRow label="CPU" value={`${plan.features.find(f => f.includes('vCPU')) ?? 'Compartido'}`} noPrice />
            <SummaryRow label="Región" value={`${region.name} · ${region.locations[0]}`} noPrice />
            <SummaryRow label="Facturación" value={cycle.label} noPrice />
            {cycle.discount > 0 && (
              <SummaryRow label="Descuento ciclo" value={`-${(cycle.discount * 100).toFixed(0)}%`} />
            )}
            {promo && (
              <SummaryRow
                label={`Promo ${promo.code}`}
                value={promo.type === 'percent' ? `-${promo.value}%` : `-${promo.value.toFixed(2)}€`}
              />
            )}
            <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
              <span className="text-sm font-medium text-slate-300">
                Total /{cycle.shortLabel}
              </span>
              <div className="flex flex-col items-end">
                {(cycle.discount > 0 || promo) && (
                  <span className="text-xs text-slate-500 line-through">
                    {(monthlyTotal * cycle.months).toFixed(2).replace('.', ',')}€
                  </span>
                )}
                <div className="flex items-baseline gap-1">
                  <span className="font-display text-2xl font-bold text-white">
                    {cycleTotal.toFixed(2).replace('.', ',')}
                  </span>
                  <span className="text-sm text-slate-400">€</span>
                </div>
              </div>
            </div>
            <div className="mt-1 flex items-center justify-between text-xs text-slate-500">
              <span>Equivale a</span>
              <span>{monthlyPriceAfterDiscount.toFixed(2).replace('.', ',')}€/mes</span>
            </div>
          </div>
        </div>

        {/* Dynamic feature checklist */}
        <FeatureChecklist
          plan={plan}
          totalRam={totalRam}
          slots={slots}
          game={game}
          region={region}
          cycle={cycle}
          totalStorage={totalStorage}
          ddosLevel={ddosLevel}
          backupFreq={backupFreq}
          supportLevel={supportLevel}
          modsSupported={modsSupported}
          subdomainIncluded={subdomainIncluded}
          sslIncluded={sslIncluded}
          dedicatedResources={dedicatedResources}
        />

        {/* Copy / Download / Email summary */}
        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            onClick={handleCopy}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 transition-all hover:bg-white/5"
          >
            {copied ? (
              <><ClipboardCheck className="h-4 w-4 text-success-500" /> Copiado</>
            ) : (
              <><Copy className="h-4 w-4" /> Copiar</>
            )}
          </button>
          <button
            onClick={handleDownload}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-200 transition-all hover:bg-white/5"
          >
            <Download className="h-4 w-4" /> Descargar .txt
          </button>
          <button
            onClick={() => setShowEmailInput(!showEmailInput)}
            className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-all ${
              showEmailInput
                ? 'border-primary-500/50 bg-primary-500/15 text-primary-300'
                : 'border-primary-500/30 bg-primary-500/10 text-primary-300 hover:bg-primary-500/20'
            }`}
          >
            <Mail className="h-4 w-4" /> Enviar por email
          </button>
        </div>

        {showEmailInput && (
          <div className="mt-3 rounded-xl border border-primary-500/25 bg-primary-500/5 p-3">
            <div className="flex gap-2">
              <input
                type="email"
                value={emailInput}
                onChange={(e) => { setEmailInput(e.target.value); setEmailError(''); }}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleEmail(); } }}
                placeholder="tu@email.com"
                className="flex-1 rounded-lg border border-white/10 bg-ink-900/60 px-3.5 py-2.5 text-sm text-slate-200 placeholder:text-slate-600 focus:border-primary-500/50 focus:outline-none focus:ring-2 focus:ring-primary-500/15"
              />
              <button
                onClick={handleEmail}
                className="rounded-lg bg-primary-500 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-400"
              >
                Enviar
              </button>
            </div>
            {emailError && (
              <p className="mt-2 text-xs text-error-500">{emailError}</p>
            )}
            <p className="mt-2 text-xs text-slate-500">
              Se abrirá tu aplicación de correo con el resumen ya escrito, listo para enviar.
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="border-t border-white/10 px-6 py-4">
        <button
          onClick={handleCheckout}
          disabled={checkout === 'loading'}
          className="btn-primary w-full disabled:opacity-60"
        >
          {checkout === 'loading' ? (
            <><Loader2 className="h-4 w-4 animate-spin" /> Procesando…</>
          ) : (
            <>Continuar al pago <ArrowRight className="h-4 w-4" /></>
          )}
        </button>
        <p className="mt-2 text-center text-xs text-slate-500">
          Sin permanencia · Cancela cuando quieras · Garantía de 30 días
        </p>
      </div>
    </ModalShell>
  );
}

function FeatureChecklist({
  plan, totalRam, slots, game, region, cycle,
  totalStorage, ddosLevel, backupFreq, supportLevel,
  modsSupported, subdomainIncluded, sslIncluded, dedicatedResources,
}: {
  plan: Plan;
  totalRam: number;
  slots: number;
  game: GameType;
  region: Region;
  cycle: CycleConfig;
  totalStorage: number;
  ddosLevel: string;
  backupFreq: string;
  supportLevel: string;
  modsSupported: boolean;
  subdomainIncluded: boolean;
  sslIncluded: boolean;
  dedicatedResources: boolean;
}) {
  const vcpuMatch = plan.features.find(f => f.includes('vCPU'));
  const vcpu = vcpuMatch ?? '2 vCPU Ryzen 7950X3D';

  type FeatureItem = {
    icon: React.ReactNode;
    label: string;
    value: string;
    dynamic?: boolean;
    highlight?: boolean;
  };

  const features: FeatureItem[] = [
    { icon: <Gamepad2 className="h-4 w-4" />, label: 'Juego', value: `${game.icon} ${game.name}`, dynamic: true, highlight: true },
    { icon: <Users className="h-4 w-4" />, label: 'Jugadores', value: `${slots} slots`, dynamic: true, highlight: true },
    { icon: <MemoryStick className="h-4 w-4" />, label: 'RAM total', value: `${totalRam} GB DDR5`, dynamic: true, highlight: true },
    { icon: <Cpu className="h-4 w-4" />, label: 'Procesador', value: vcpu },
    { icon: <HardDrive className="h-4 w-4" />, label: 'Almacenamiento', value: `${totalStorage} GB SSD NVMe` },
    { icon: <Globe className="h-4 w-4" />, label: 'Centro de datos', value: `${region.name} · ${region.locations[0]}`, dynamic: true },
    { icon: <Shield className="h-4 w-4" />, label: 'Protección', value: ddosLevel },
    { icon: <Database className="h-4 w-4" />, label: 'Backups', value: backupFreq },
    { icon: <Cloud className="h-4 w-4" />, label: 'Soporte', value: supportLevel },
    { icon: <Calendar className="h-4 w-4" />, label: 'Facturación', value: cycle.label, dynamic: true },
    { icon: <Gamepad2 className="h-4 w-4" />, label: 'Mods y plugins', value: modsSupported ? 'Soportados' : 'No soportados' },
    { icon: <Globe className="h-4 w-4" />, label: subdomainIncluded ? 'Subdominio' : 'SSL y dominio', value: sslIncluded ? 'Dominio propio + SSL' : subdomainIncluded ? 'Subdominio personalizado' : 'No incluido' },
    { icon: <Server className="h-4 w-4" />, label: 'Recursos', value: dedicatedResources ? 'Dedicados aislados' : 'Compartidos' },
    { icon: <Lock className="h-4 w-4" />, label: 'SLA', value: dedicatedResources ? '99.99% uptime' : '99.9% uptime' },
    { icon: <Zap className="h-4 w-4" />, label: 'Instalación', value: '1 clic, lista en minutos' },
    { icon: <Tag className="h-4 w-4" />, label: 'Sin permanencia', value: 'Cancela cuando quieras' },
  ];

  return (
    <div className="mt-4 rounded-xl border border-white/10 bg-ink-900/60 p-4">
      <h4 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
        <Check className="h-3.5 w-3.5 text-success-500" />
        Todo lo que incluye tu servidor
      </h4>
      <div className="grid gap-2.5 sm:grid-cols-2">
        {features.map((f, i) => (
          <div
            key={i}
            className={`flex items-start gap-2.5 rounded-lg p-2 transition-colors ${
              f.dynamic ? 'bg-primary-500/5' : 'bg-white/[0.02]'
            }`}
          >
            <div className={`flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg ${
              f.highlight ? 'bg-primary-500/15 text-primary-400' : 'bg-white/5 text-slate-400'
            }`}>
              {f.icon}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-slate-500">{f.label}</p>
              <p className={`text-sm font-medium truncate ${
                f.highlight ? 'text-white' : 'text-slate-300'
              }`}>
                {f.value}
              </p>
            </div>
            {f.dynamic && (
              <span className="flex-shrink-0 rounded-full bg-primary-500/10 px-1.5 py-0.5 text-[9px] font-medium text-primary-400">
                auto
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function SummaryRow({ label, value, noPrice }: { label: string; value: string; noPrice?: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-slate-400">{label}</span>
      <span className={noPrice ? 'text-slate-300' : 'text-white font-medium'}>{value}</span>
    </div>
  );
}

function ModalShell({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in" />
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-2xl glass shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
}

