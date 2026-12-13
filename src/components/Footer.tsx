import { Server, Globe, Twitter, Github, Linkedin } from 'lucide-react';

const columns: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Servicios',
    links: [
      { label: 'Hosting Web', href: '#services' },
      { label: 'Hosting Cloud', href: '#services' },
      { label: 'VPS', href: '#services' },
      { label: 'Servidores Dedicados', href: '#services' },
      { label: 'Dominios', href: '#services' },
      { label: 'SSL y Seguridad', href: '#services' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Sobre nosotros', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Trabaja con nosotros', href: '#' },
      { label: 'Partners', href: '#' },
      { label: 'Afiliados', href: '#' },
      { label: 'Contacto', href: '#support' },
    ],
  },
  {
    title: 'Soporte',
    links: [
      { label: 'Centro de ayuda', href: '#support' },
      { label: 'Estado del servicio', href: '#/status' },
      { label: 'Documentación', href: '#' },
      { label: 'Comunidad', href: '#' },
      { label: 'Migraciones', href: '#' },
      { label: 'Abrir ticket', href: '#support' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Términos de servicio', href: '#' },
      { label: 'Privacidad', href: '#' },
      { label: 'Cookies', href: '#' },
      { label: 'SLA', href: '#' },
      { label: 'Política de uso aceptable', href: '#' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-ink-800/50">
      {/* CTA banner */}
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="relative -translate-y-12 overflow-hidden rounded-3xl glass p-8 lg:p-12">
          <div className="absolute inset-0 -z-10 grid-bg opacity-30" />
          <div className="absolute -right-20 -top-20 -z-10 h-60 w-60 rounded-full bg-primary-500/20 blur-3xl" />
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div>
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                ¿Listo para despegar?
              </h3>
              <p className="mt-2 text-slate-400">
                Prueba ZyperHost 30 días sin compromiso. Migración gratis incluida.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a href="#pricing" className="btn-primary">Ver planes</a>
              <a href="#support" className="btn-ghost">Hablar con ventas</a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer links */}
      <div className="mx-auto max-w-7xl px-5 lg:px-8 pb-10">
        <div className="grid gap-10 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary-400 to-accent-500">
                <Server className="h-5 w-5 text-white" />
              </div>
              <span className="font-display text-lg font-bold text-white">
                Zyper<span className="text-primary-400">Host</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm text-slate-400">
              Infraestructura en la nube de alto rendimiento con soporte humano 24/7.
              Construido por desarrolladores, para desarrolladores.
            </p>
            <div className="mt-5 flex gap-3">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-primary-500/30 hover:bg-primary-500/10 hover:text-primary-400"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-sm text-slate-400 transition-colors hover:text-primary-400"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} ZyperHost. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Globe className="h-4 w-4" />
            <span>Europa · América · Asia-Pacífico</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
