const UPTIME_URL = 'https://uptime.zyperhost.com/status/zyperhost';

export function StatusPage() {
  window.location.replace(UPTIME_URL);

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-900">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-500 border-t-transparent" />
        <p className="text-sm text-slate-400">
          Redirigiendo al estado del sistema…
        </p>
      </div>
      <a
        href={UPTIME_URL}
        className="absolute bottom-6 text-xs text-slate-500 hover:text-primary-400 transition-colors"
      >
        Si no eres redirigido, haz clic aquí
        <span className="sr-only">{UPTIME_URL}</span>
      </a>
    </div>
  );
}
