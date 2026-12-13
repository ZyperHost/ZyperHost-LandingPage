import { Server, Cpu, HardDrive, Zap, Shield, Globe } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute left-1/2 top-0 -z-10 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-primary-500/20 blur-[120px]" />
      <div className="absolute right-0 top-40 -z-10 h-[400px] w-[400px] rounded-full bg-accent-500/10 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-slate-300 animate-fade-in">
            <Zap className="h-4 w-4 text-accent-400" />
            <span>Nueva generación de infraestructura en la nube</span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl animate-fade-up">
            Hosting que escala al
            <br />
            <span className="gradient-text">ritmo de tu negocio</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Servidores SSD NVMe, red global Anycast y soporte experto 24/7.
            Despliega tu proyecto en minutos con un panel pensado para desarrolladores.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <a href="#pricing" className="btn-primary w-full sm:w-auto">
              Ver planes y precios
            </a>
            <a href="#services" className="btn-ghost w-full sm:w-auto">
              Explorar servicios
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-slate-400 animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <span className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-success-500" />
              Uptime 99.9% garantizado
            </span>
            <span className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-primary-400" />
              14 centros de datos
            </span>
            <span className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-accent-400" />
              Activación en 60 segundos
            </span>
          </div>
        </div>

        <div className="relative mt-16 lg:mt-20">
          <TerminalMockup />
        </div>
      </div>
    </section>
  );
}

function TerminalMockup() {
  return (
    <div className="mx-auto max-w-4xl animate-fade-up" style={{ animationDelay: '0.35s' }}>
      <div className="glass rounded-2xl p-1.5 shadow-2xl shadow-primary-900/40 glow">
        <div className="rounded-xl bg-ink-900/80 overflow-hidden">
          <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-error-500/80" />
            <span className="h-3 w-3 rounded-full bg-warning-500/80" />
            <span className="h-3 w-3 rounded-full bg-success-500/80" />
            <span className="ml-3 font-mono text-xs text-slate-500">zyperhost@console — deploy</span>
          </div>
          <div className="p-6 font-mono text-sm leading-relaxed">
            <p className="text-slate-500">$ <span className="text-slate-300">zyper deploy --app mi-sitio --region madrid</span></p>
            <p className="mt-2 text-primary-400">→ Empaquetando proyecto…</p>
            <p className="text-primary-400">→ Subiendo imagen (24.3 MB)…</p>
            <p className="text-accent-400">→ Asignando dominio mi-sitio.zyper.app…</p>
            <p className="mt-2 text-success-500">✓ Desplegado en 58 segundos</p>
            <p className="text-slate-400">  https://mi-sitio.zyper.app</p>
            <p className="mt-3 text-slate-500">$ <span className="inline-block h-4 w-2 animate-pulse bg-primary-400 align-middle" /></p>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard icon={<Cpu className="h-5 w-5" />} value="1.2ms" label="Latencia media" />
        <StatCard icon={<HardDrive className="h-5 w-5" />} value="NVMe" label="Almacenamiento" />
        <StatCard icon={<Server className="h-5 w-5" />} value="14" label="Centros de datos" />
        <StatCard icon={<Zap className="h-5 w-5" />} value="60s" label="Despliegue" />
      </div>
    </div>
  );
}

function StatCard({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) {
  return (
    <div className="glass rounded-xl p-4 text-center transition-transform hover:scale-105">
      <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500/15 text-primary-400">
        {icon}
      </div>
      <p className="font-display text-xl font-bold text-white">{value}</p>
      <p className="mt-0.5 text-xs text-slate-400">{label}</p>
    </div>
  );
}
