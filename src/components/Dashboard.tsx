import { useEffect, useState } from 'react';
import {
  Server, Loader2, LogOut, Globe, Gamepad2, Cloud, Wrench, Receipt,
  CreditCard, CheckCircle2, AlertCircle, FileText, ArrowLeft, X,
  Download, CalendarClock, Euro, Package,
} from 'lucide-react';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

type Service = {
  id: string;
  name: string;
  type: string;
  status: string;
  plan_price: number;
  unit: string;
  next_renewal: string;
  specs: Record<string, unknown>;
};

type Invoice = {
  id: string;
  number: string;
  description: string;
  amount: number;
  status: string;
  issued_at: string;
  due_at: string;
};

const typeIcons: Record<string, React.ReactNode> = {
  hosting: <Globe className="h-5 w-5" />,
  gaming: <Gamepad2 className="h-5 w-5" />,
  selfhosted: <Cloud className="h-5 w-5" />,
  onsite: <Wrench className="h-5 w-5" />,
};

const typeLabels: Record<string, string> = {
  hosting: 'Hosting web',
  gaming: 'Servidor gaming',
  selfhosted: 'Autoalojado',
  onsite: 'Servicio presencial',
};

const statusStyles: Record<string, string> = {
  active: 'bg-success-500/15 text-success-500',
  provisioning: 'bg-warning-500/15 text-warning-500',
  suspended: 'bg-error-500/15 text-error-500',
};

const statusLabels: Record<string, string> = {
  active: 'Activo',
  provisioning: 'Aprovisionando',
  suspended: 'Suspendido',
};

const invoiceStatusStyles: Record<string, string> = {
  paid: 'bg-success-500/15 text-success-500',
  pending: 'bg-warning-500/15 text-warning-500',
  overdue: 'bg-error-500/15 text-error-500',
};

const invoiceStatusLabels: Record<string, string> = {
  paid: 'Pagada',
  pending: 'Pendiente',
  overdue: 'Vencida',
};

function formatDate(iso: string) {
  return new Date(iso + 'T00:00:00').toLocaleDateString('es-ES', {
    day: 'numeric', month: 'short', year: 'numeric',
  });
}

export function Dashboard() {
  const [session, setSession] = useState<{ email: string; name: string } | null>(null);
  const [loading, setLoading] = useState(true);
  const [services, setServices] = useState<Service[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [error, setError] = useState('');
  const [tab, setTab] = useState<'services' | 'invoices'>('services');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      setError('El servicio de cuentas no está disponible ahora mismo.');
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        setSession({
          email: data.session.user.email ?? '',
          name: (data.session.user.user_metadata?.full_name as string) ?? data.session.user.email ?? 'Cliente',
        });
      }
      setLoading(false);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      (async () => {
        if (session) {
          setSession({
            email: session.user.email ?? '',
            name: (session.user.user_metadata?.full_name as string) ?? session.user.email ?? 'Cliente',
          });
        } else {
          setSession(null);
          window.location.hash = '#/login';
        }
      })();
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session || !supabase) return;

    (async () => {
      const [servicesRes, invoicesRes] = await Promise.all([
        supabase.from('customer_services').select('*').order('created_at', { ascending: false }),
        supabase.from('customer_invoices').select('*').order('issued_at', { ascending: false }),
      ]);

      if (servicesRes.error || invoicesRes.error) {
        setError('No pudimos cargar tus datos. Inténtalo de nuevo en unos minutos.');
        return;
      }

      setServices(servicesRes.data ?? []);
      setInvoices(invoicesRes.data ?? []);
    })();
  }, [session]);

  const handleSignOut = async () => {
    if (!supabase) return;
    await supabase.auth.signOut();
    window.location.hash = '';
  };

  const handleDownloadInvoice = (invoice: Invoice) => {
    const lines = [
      '========================================',
      '   ZYPERHOST - Factura',
      '========================================',
      '',
      `Número:      ${invoice.number}`,
      `Fecha:       ${formatDate(invoice.issued_at)}`,
      `Vencimiento: ${formatDate(invoice.due_at)}`,
      `Estado:      ${invoiceStatusLabels[invoice.status] ?? invoice.status}`,
      '',
      `Concepto:    ${invoice.description}`,
      '',
      `Importe:     ${invoice.amount.toFixed(2).replace('.', ',')} €`,
      '',
      '========================================',
      '  Gracias por confiar en ZyperHost',
      '========================================',
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `factura-${invoice.number}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-ink-900">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-primary-500 border-t-transparent" />
      </div>
    );
  }

  if (!session) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-ink-900 px-5 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-warning-500/15 text-warning-500">
          <AlertCircle className="h-7 w-7" />
        </div>
        <h1 className="font-display text-2xl font-bold text-white">Necesitas iniciar sesión</h1>
        <p className="max-w-sm text-sm text-slate-400">
          Esta zona es privada. Inicia sesión para ver tus servicios y facturas.
        </p>
        <a href="#/login" className="btn-primary mt-2">Ir a iniciar sesión</a>
      </div>
    );
  }

  const pendingInvoices = invoices.filter(i => i.status !== 'paid');
  const activeServices = services.filter(s => s.status === 'active');
  const monthlySpend = activeServices
    .filter(s => s.unit === '/mes')
    .reduce((sum, s) => sum + Number(s.plan_price), 0);

  return (
    <div className="min-h-screen bg-ink-900">
      {/* Top bar */}
      <header className="sticky top-0 z-40 glass border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary-400 to-accent-500">
              <Server className="h-4 w-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white leading-tight">Panel de cliente</p>
              <p className="text-xs text-slate-400">{session.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#"
              className="hidden items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 sm:flex"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Web principal
            </a>
            <button
              onClick={handleSignOut}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 px-3 py-2 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white"
            >
              <LogOut className="h-3.5 w-3.5" /> Salir
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-8 lg:px-8">
        {error && (
          <div className="mb-6 flex items-center gap-2 rounded-xl border border-error-500/20 bg-error-500/10 px-4 py-3 text-sm text-error-500">
            <AlertCircle className="h-4 w-4 flex-shrink-0" /> {error}
          </div>
        )}

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500/15 text-primary-400">
                <Package className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Servicios activos</p>
                <p className="font-display text-2xl font-bold text-white">{activeServices.length}</p>
              </div>
            </div>
          </div>
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-500/15 text-accent-400">
                <Euro className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Gasto mensual</p>
                <p className="font-display text-2xl font-bold text-white">
                  {monthlySpend.toFixed(2).replace('.', ',')}€
                </p>
              </div>
            </div>
          </div>
          <div className="glass rounded-2xl p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warning-500/15 text-warning-500">
                <Receipt className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-slate-500">Facturas pendientes</p>
                <p className="font-display text-2xl font-bold text-white">{pendingInvoices.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex gap-1 rounded-xl bg-ink-800/60 p-1 sm:inline-flex">
          <button
            onClick={() => setTab('services')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${
              tab === 'services' ? 'bg-primary-500 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Package className="h-4 w-4" /> Mis servicios
          </button>
          <button
            onClick={() => setTab('invoices')}
            className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition-colors ${
              tab === 'invoices' ? 'bg-primary-500 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Receipt className="h-4 w-4" /> Facturas
          </button>
        </div>

        {/* Services tab */}
        {tab === 'services' && (
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {services.length === 0 ? (
              <div className="col-span-full flex flex-col items-center rounded-2xl glass p-10 text-center">
                <Package className="h-10 w-10 text-slate-600" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">Aún no tienes servicios</h3>
                <p className="mt-1 max-w-sm text-sm text-slate-400">
                  Cuando contrates un plan aparecerá aquí con todos sus detalles.
                </p>
                <a href="#pricing" className="btn-primary mt-6">Ver planes</a>
              </div>
            ) : (
              services.map((s) => (
                <div key={s.id} className="glass rounded-2xl p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500/15 text-primary-400">
                        {typeIcons[s.type] ?? <Server className="h-5 w-5" />}
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-white">{s.name}</h3>
                        <p className="text-xs text-slate-500">{typeLabels[s.type] ?? s.type}</p>
                      </div>
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${statusStyles[s.status] ?? 'bg-white/10 text-slate-300'}`}>
                      {statusLabels[s.status] ?? s.status}
                    </span>
                  </div>
                  <div className="mt-4 flex items-end justify-between border-t border-white/10 pt-4">
                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <CalendarClock className="h-3.5 w-3.5" />
                      Renueva el {formatDate(s.next_renewal)}
                    </div>
                    <div className="text-right">
                      <span className="font-display text-lg font-bold text-white">
                        {Number(s.plan_price).toFixed(2).replace('.', ',')}€
                      </span>
                      <span className="text-xs text-slate-500">{s.unit}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Invoices tab */}
        {tab === 'invoices' && (
          <div className="mt-6 overflow-hidden rounded-2xl glass">
            {invoices.length === 0 ? (
              <div className="flex flex-col items-center p-10 text-center">
                <Receipt className="h-10 w-10 text-slate-600" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">No hay facturas todavía</h3>
                <p className="mt-1 max-w-sm text-sm text-slate-400">
                  Tus facturas aparecerán aquí una vez emitidas.
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-slate-500">
                      <th className="px-5 py-3.5 font-medium">Número</th>
                      <th className="px-5 py-3.5 font-medium">Fecha</th>
                      <th className="px-5 py-3.5 font-medium">Importe</th>
                      <th className="px-5 py-3.5 font-medium">Estado</th>
                      <th className="px-5 py-3.5 font-medium text-right">Detalle</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map((inv) => (
                      <tr key={inv.id} className="border-b border-white/5 transition-colors last:border-0 hover:bg-white/[0.03]">
                        <td className="px-5 py-4 font-mono text-xs text-primary-400">{inv.number}</td>
                        <td className="px-5 py-4 text-slate-300">{formatDate(inv.issued_at)}</td>
                        <td className="px-5 py-4 font-medium text-white">
                          {Number(inv.amount).toFixed(2).replace('.', ',')}€
                        </td>
                        <td className="px-5 py-4">
                          <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${invoiceStatusStyles[inv.status] ?? 'bg-white/10 text-slate-300'}`}>
                            {invoiceStatusLabels[inv.status] ?? inv.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            onClick={() => setSelectedInvoice(inv)}
                            className="rounded-lg border border-white/10 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/5 hover:text-white"
                          >
                            Ver
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Invoice detail modal */}
      {selectedInvoice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedInvoice(null)}
        >
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div
            className="relative w-full max-w-md rounded-2xl glass shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-white/10 px-6 py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/15 text-primary-400">
                  <FileText className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-white">Factura {selectedInvoice.number}</h2>
                  <p className="text-xs text-slate-400">{formatDate(selectedInvoice.issued_at)}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedInvoice(null)}
                className="rounded-lg p-2 text-slate-400 hover:bg-white/5 hover:text-white transition-colors"
                aria-label="Cerrar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="px-6 py-5">
              <div className="rounded-xl border border-white/10 bg-ink-900/60 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-400">Concepto</span>
                  <span className="text-right font-medium text-white">{selectedInvoice.description}</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-slate-400">Vencimiento</span>
                  <span className="text-slate-300">{formatDate(selectedInvoice.due_at)}</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm">
                  <span className="text-slate-400">Estado</span>
                  <span className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${invoiceStatusStyles[selectedInvoice.status] ?? 'bg-white/10 text-slate-300'}`}>
                    {invoiceStatusLabels[selectedInvoice.status] ?? selectedInvoice.status}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className="text-sm font-medium text-slate-300">Total</span>
                  <span className="font-display text-xl font-bold text-white">
                    {Number(selectedInvoice.amount).toFixed(2).replace('.', ',')}€
                  </span>
                </div>
              </div>

              <button
                onClick={() => handleDownloadInvoice(selectedInvoice)}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-primary-500/30 bg-primary-500/10 px-4 py-2.5 text-sm font-medium text-primary-300 transition-all hover:bg-primary-500/20"
              >
                <CreditCard className="hidden" />
                <Download className="h-4 w-4" /> Descargar factura
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
