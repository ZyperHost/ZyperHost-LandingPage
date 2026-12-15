import { useEffect, useState } from 'react';
import { Server, Menu, X } from 'lucide-react';

const navLinks = [
  { label: 'Servicios', href: '#services' },
  { label: 'Precios', href: '#pricing' },
  { label: 'Características', href: '#features' },
  { label: 'Soporte', href: '#support' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass shadow-lg shadow-ink-900/40' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary-400 to-accent-500 shadow-lg shadow-primary-500/30">
            <Server className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-lg font-bold tracking-tight text-white">
            Zyper<span className="text-primary-400">Host</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#/status"
            className="ml-2 flex items-center gap-1.5 rounded-lg border border-success-500/20 bg-success-500/10 px-3 py-2 text-sm font-medium text-success-500 transition-colors hover:bg-success-500/20"
          >
            <span className="h-2 w-2 rounded-full bg-success-500 animate-pulse-slow" />
            Estado del sistema
          </a>
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="#/login"
            className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
          >
            Iniciar sesión
          </a>
          <a href="#/register" className="btn-primary">
            Crear cuenta
          </a>
        </div>

        <button
          className="rounded-lg p-2 text-white lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {open && (
        <div className="glass border-t border-white/10 px-5 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-3 text-base font-medium text-slate-200 hover:bg-white/5"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#/status"
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-3 text-base font-medium text-success-500 hover:bg-white/5 flex items-center gap-2"
            >
              <span className="h-2 w-2 rounded-full bg-success-500 animate-pulse-slow" />
              Estado del sistema
            </a>
            <a
              href="#/login"
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-3 text-base font-medium text-slate-200 hover:bg-white/5"
            >
              Iniciar sesión
            </a>
            <a
              href="#/register"
              onClick={() => setOpen(false)}
              className="btn-primary mt-3 w-full"
            >
              Crear cuenta
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
