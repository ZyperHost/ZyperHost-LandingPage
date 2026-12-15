import { useState } from 'react';
import { Server, Loader2, AlertCircle, CheckCircle2, Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

type Mode = 'login' | 'register';

export function AuthPage({ mode }: { mode: Mode }) {
  const isLogin = mode === 'login';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSupabaseConfigured || !supabase) {
      setStatus('error');
      setErrorMsg('El servicio de cuentas no está disponible ahora mismo. Inténtalo más tarde.');
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setStatus('error');
        setErrorMsg(
          error.message.includes('Invalid login')
            ? 'Email o contraseña incorrectos.'
            : 'No pudimos iniciar sesión. Inténtalo de nuevo.'
        );
        return;
      }
      setStatus('success');
      window.location.hash = '#/dashboard';
      return;
    }

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } },
    });
    if (error) {
      setStatus('error');
      setErrorMsg(
        error.message.includes('already registered')
          ? 'Ya existe una cuenta con este email. Inicia sesión.'
          : error.message.includes('Password')
            ? 'La contraseña debe tener al menos 6 caracteres.'
            : 'No pudimos crear tu cuenta. Inténtalo de nuevo.'
      );
      return;
    }
    setStatus('success');
    window.location.hash = '#/dashboard';
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-900 px-5 py-24">
      <div className="absolute left-1/2 top-1/2 -z-10 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/10 blur-[120px]" />

      <div className="w-full max-w-md">
        <a href="#" className="mb-8 flex items-center justify-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary-400 to-accent-500 shadow-lg shadow-primary-500/30">
            <Server className="h-5 w-5 text-white" />
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-white">
            Zyper<span className="text-primary-400">Host</span>
          </span>
        </a>

        <div className="glass rounded-2xl p-8">
          {status === 'success' && !isLogin ? (
            <div className="flex flex-col items-center py-6 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-success-500/15 text-success-500">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h1 className="mt-5 font-display text-2xl font-bold text-white">¡Cuenta creada!</h1>
              <p className="mt-2 text-sm text-slate-400">
                Ya has iniciado sesión. Bienvenido a ZyperHost.
              </p>
              <a href="#" className="btn-primary mt-6 w-full">Volver a la página principal</a>
            </div>
          ) : (
            <>
              <div className="text-center">
                <h1 className="font-display text-2xl font-bold text-white">
                  {isLogin ? 'Inicia sesión' : 'Crea tu cuenta'}
                </h1>
                <p className="mt-2 text-sm text-slate-400">
                  {isLogin
                    ? 'Accede a tu panel de cliente y gestiona tus servicios.'
                    : 'Empieza en menos de un minuto. Sin permanencia.'}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                {!isLogin && (
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-medium text-slate-300">Nombre</span>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Tu nombre"
                        className="auth-input pl-10"
                      />
                    </div>
                  </label>
                )}

                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-slate-300">Email</span>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tucorreo@ejemplo.com"
                      className="auth-input pl-10"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-sm font-medium text-slate-300">Contraseña</span>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={isLogin ? 'Tu contraseña' : 'Mínimo 6 caracteres'}
                      className="auth-input pl-10 pr-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                      aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </label>

                {status === 'error' && (
                  <div className="flex items-center gap-2 rounded-xl border border-error-500/20 bg-error-500/10 px-4 py-3 text-sm text-error-500">
                    <AlertCircle className="h-4 w-4 flex-shrink-0" />
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="btn-primary w-full disabled:opacity-60"
                >
                  {status === 'loading' ? (
                    <><Loader2 className="h-4 w-4 animate-spin" /> {isLogin ? 'Iniciando sesión…' : 'Creando cuenta…'}</>
                  ) : (
                    <>{isLogin ? 'Iniciar sesión' : 'Crear cuenta'}</>
                  )}
                </button>
              </form>

              <div className="mt-6 border-t border-white/10 pt-5 text-center text-sm text-slate-400">
                {isLogin ? (
                  <>¿No tienes cuenta? <a href="#/register" className="font-medium text-primary-400 hover:underline">Regístrate gratis</a></>
                ) : (
                  <>¿Ya tienes cuenta? <a href="#/login" className="font-medium text-primary-400 hover:underline">Inicia sesión</a></>
                )}
              </div>
            </>
          )}
        </div>

        <a href="#" className="mt-6 block text-center text-xs text-slate-500 hover:text-slate-300 transition-colors">
          Volver a la página principal
        </a>
      </div>

      <style>{`
        .auth-input {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(10,15,28,0.6);
          padding: 0.7rem 0.9rem;
          font-size: 0.875rem;
          color: #e2e8f0;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .auth-input:focus {
          outline: none;
          border-color: rgba(51,164,255,0.5);
          box-shadow: 0 0 0 3px rgba(51,164,255,0.15);
        }
        .auth-input::placeholder { color: #64748b; }
      `}</style>
    </div>
  );
}
