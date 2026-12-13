import { useEffect, useState } from 'react';
import { Mail, Loader2, CheckCircle2, AlertCircle, Bell, BellOff } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

type SubscribeState = 'idle' | 'loading' | 'success' | 'error' | 'already';

export function StatusSubscribe() {
  const [email, setEmail] = useState('');
  const [notifyIncidents, setNotifyIncidents] = useState(true);
  const [notifyMaintenance, setNotifyMaintenance] = useState(true);
  const [state, setState] = useState<SubscribeState>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!notifyIncidents && !notifyMaintenance) {
      setState('error');
      setErrorMsg('Selecciona al menos un tipo de notificación.');
      return;
    }

    setState('loading');
    setErrorMsg('');

    if (!isSupabaseConfigured || !supabase) {
      setState('error');
      setErrorMsg('El servicio de suscripción no está disponible ahora mismo.');
      return;
    }

    // Check if already subscribed
    const { data: existing } = await supabase
      .from('status_subscribers')
      .select('id')
      .eq('email', email)
      .maybeSingle();

    if (existing) {
      setState('already');
      return;
    }

    const { error: insertError } = await supabase
      .from('status_subscribers')
      .insert({
        email,
        notify_incidents: notifyIncidents,
        notify_maintenance: notifyMaintenance,
      });

    if (insertError) {
      // Unique constraint violation = already subscribed
      if (insertError.code === '23505') {
        setState('already');
        return;
      }
      setState('error');
      setErrorMsg('No pudimos procesar tu suscripción. Inténtalo de nuevo.');
      return;
    }

    setState('success');
    setEmail('');
  };

  if (state === 'success') {
    return (
      <div className="glass rounded-2xl p-6 lg:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-success-500/15 text-success-500">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h3 className="mt-4 font-display text-xl font-bold text-white">¡Suscripción confirmada!</h3>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            Recibirás alertas por email cada vez que haya un incidente o un mantenimiento programado.
            Puedes darte de baja en cualquier momento desde el enlace que aparece en cada notificación.
          </p>
          <button onClick={() => setState('idle')} className="btn-ghost mt-6">
            Suscribir otro email
          </button>
        </div>
      </div>
    );
  }

  if (state === 'already') {
    return (
      <div className="glass rounded-2xl p-6 lg:p-8">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-500/15 text-primary-400">
            <Bell className="h-7 w-7" />
          </div>
          <h3 className="mt-4 font-display text-xl font-bold text-white">Ya estás suscrito</h3>
          <p className="mt-2 max-w-md text-sm text-slate-400">
            Este email ya recibe notificaciones de estado de ZyperHost. Si no te llegan los emails,
            revisa tu carpeta de spam o contacta con soporte.
          </p>
          <button onClick={() => setState('idle')} className="btn-ghost mt-6">
            Volver
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="glass rounded-2xl p-6 lg:p-8">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary-500/15 text-primary-400">
          <Bell className="h-6 w-6" />
        </div>
        <div className="flex-1">
          <h3 className="font-display text-xl font-bold text-white">Recibe alertas en tu email</h3>
          <p className="mt-1.5 text-sm text-slate-400">
            Suscríbete para recibir notificaciones inmediatas sobre incidentes, cortes programados
            y mantenimientos de la infraestructura de ZyperHost.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-slate-300">
            Email <span className="text-primary-400">*</span>
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tucorreo@ejemplo.com"
              className="w-full rounded-xl border border-white/10 bg-ink-900/60 py-3 pl-10 pr-4 text-sm text-slate-200 transition-all placeholder:text-slate-600 focus:border-primary-500/50 focus:outline-none focus:ring-2 focus:ring-primary-500/15"
            />
          </div>
        </div>

        <div>
          <p className="mb-3 text-sm font-medium text-slate-300">¿Qué quieres recibir?</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <NotificationToggle
              checked={notifyIncidents}
              onChange={setNotifyIncidents}
              icon={<AlertCircle className="h-4 w-4" />}
              title="Incidentes"
              desc="Interrupciones y cortes de servicio"
              color="error"
            />
            <NotificationToggle
              checked={notifyMaintenance}
              onChange={setNotifyMaintenance}
              icon={<Bell className="h-4 w-4" />}
              title="Mantenimientos"
              desc="Ventanas programadas y avisos previos"
              color="primary"
            />
          </div>
        </div>

        {state === 'error' && (
          <div className="flex items-center gap-2 rounded-xl border border-error-500/20 bg-error-500/10 px-4 py-3 text-sm text-error-500">
            <AlertCircle className="h-4 w-4 flex-shrink-0" />
            {errorMsg}
          </div>
        )}

        <button
          type="submit"
          disabled={state === 'loading'}
          className="btn-primary w-full disabled:opacity-60"
        >
          {state === 'loading' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Suscribiendo…
            </>
          ) : (
            <>
              <Bell className="h-4 w-4" />
              Suscribirme a las alertas
            </>
          )}
        </button>

        <p className="text-center text-xs text-slate-500">
          No compartiremos tu email con terceros. Puedes cancelar la suscripción en cualquier momento.
        </p>
      </form>
    </div>
  );
}

function NotificationToggle({
  checked,
  onChange,
  icon,
  title,
  desc,
  color,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  icon: React.ReactNode;
  title: string;
  desc: string;
  color: 'error' | 'primary';
}) {
  const activeBg = color === 'error' ? 'border-error-500/30 bg-error-500/10' : 'border-primary-500/30 bg-primary-500/10';
  const activeText = color === 'error' ? 'text-error-500' : 'text-primary-400';

  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-all ${
        checked ? activeBg : 'border-white/10 bg-white/5 hover:border-white/20'
      }`}
    >
      <div className={`flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg transition-colors ${
        checked ? `${activeText} bg-white/10` : 'text-slate-500 bg-white/5'
      }`}>
        {checked ? icon : <BellOff className="h-4 w-4" />}
      </div>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold ${checked ? 'text-white' : 'text-slate-400'}`}>{title}</p>
        <p className="text-xs text-slate-500">{desc}</p>
      </div>
      <div className={`h-5 w-5 flex-shrink-0 rounded-full border-2 transition-colors ${
        checked
          ? (color === 'error' ? 'border-error-500 bg-error-500' : 'border-primary-500 bg-primary-500')
          : 'border-slate-600'
      }`}>
        {checked && (
          <svg viewBox="0 0 12 12" className="h-full w-full p-0.5 text-white" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2 6l3 3 5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </button>
  );
}

/* ---------- Unsubscribe component ---------- */

export function UnsubscribeView({ token }: { token: string }) {
  const [state, setState] = useState<'loading' | 'success' | 'error'>('loading');

  useEffect(() => {
    (async () => {
      if (!isSupabaseConfigured || !supabase) {
        setState('error');
        return;
      }

      const { error: delError } = await supabase
        .from('status_subscribers')
        .delete()
        .eq('unsubscribe_token', token);

      if (delError) {
        setState('error');
      } else {
        setState('success');
      }
    })();
  }, [token]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-900 px-5">
      <div className="glass max-w-md rounded-2xl p-8 text-center">
        {state === 'loading' && (
          <>
            <Loader2 className="mx-auto h-10 w-10 animate-spin text-primary-400" />
            <p className="mt-4 text-slate-400">Procesando tu baja…</p>
          </>
        )}
        {state === 'success' && (
          <>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-success-500/15 text-success-500">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h1 className="mt-4 font-display text-xl font-bold text-white">Suscripción cancelada</h1>
            <p className="mt-2 text-sm text-slate-400">
              Ya no recibirás notificaciones de estado de ZyperHost. Puedes volver a suscribirte
              en cualquier momento desde la página de estado.
            </p>
            <a href="#/status" className="btn-primary mt-6">Volver a la página de estado</a>
          </>
        )}
        {state === 'error' && (
          <>
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-error-500/15 text-error-500">
              <AlertCircle className="h-7 w-7" />
            </div>
            <h1 className="mt-4 font-display text-xl font-bold text-white">No pudimos procesar tu baja</h1>
            <p className="mt-2 text-sm text-slate-400">
              El enlace puede haber expirado o ya no ser válido. Si sigues recibiendo notificaciones,
              contacta con soporte en soporte@zyperhost.com.
            </p>
            <a href="#/status" className="btn-ghost mt-6">Ir a la página de estado</a>
          </>
        )}
      </div>
    </div>
  );
}
