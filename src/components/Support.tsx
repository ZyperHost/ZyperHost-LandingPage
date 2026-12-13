import { useState } from 'react';
import { LifeBuoy, Send, CheckCircle2, AlertCircle, Loader2, MessageSquare, Phone, Mail } from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { supabase, isSupabaseConfigured } from '@/lib/supabase';

type FormState = {
  name: string;
  email: string;
  subject: string;
  category: string;
  priority: string;
  message: string;
};

const initialForm: FormState = {
  name: '',
  email: '',
  subject: '',
  category: 'general',
  priority: 'medium',
  message: '',
};

const categories = [
  { value: 'general', label: 'Consulta general' },
  { value: 'sales', label: 'Ventas' },
  { value: 'technical', label: 'Soporte técnico' },
  { value: 'billing', label: 'Facturación' },
];

const priorities = [
  { value: 'low', label: 'Baja', color: 'text-slate-400' },
  { value: 'medium', label: 'Media', color: 'text-primary-400' },
  { value: 'high', label: 'Alta', color: 'text-warning-500' },
  { value: 'urgent', label: 'Urgente', color: 'text-error-500' },
];

const faqs = [
  {
    q: '¿Cuánto tarda en activarse mi cuenta?',
    a: 'La mayoría de planes se activan en menos de 60 segundos tras el pago. Recibirás tus credenciales por correo.',
  },
  {
    q: '¿Puedo migrar mi web desde otro proveedor?',
    a: 'Sí, nuestro equipo de migración transfiere tu sitio sin coste y sin interrupciones en menos de 24 horas.',
  },
  {
    q: '¿Qué pasa si supero los recursos de mi plan?',
    a: 'Te avisamos antes de que ocurra. Puedes subir de plan con un clic sin perder datos ni configuración.',
  },
  {
    q: '¿Ofrecéis garantía de devolución?',
    a: 'Sí, tienes 30 días para probar el servicio. Si no estás satisfecho, te devolvemos el 100% del importe.',
  },
];

export function Support() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [ticketNumber, setTicketNumber] = useState<number | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setErrorMsg('');

    if (!isSupabaseConfigured || !supabase) {
      setStatus('error');
      setErrorMsg('El servicio de soporte no está conectado todavía. Vuelve a intentarlo más tarde.');
      return;
    }

    const { data, error } = await supabase
      .from('support_tickets')
      .insert({
        name: form.name,
        email: form.email,
        subject: form.subject,
        category: form.category,
        priority: form.priority,
        message: form.message,
      })
      .select('ticket_number')
      .maybeSingle();

    if (error) {
      setStatus('error');
      setErrorMsg('No pudimos enviar tu mensaje. Revisa los datos e inténtalo de nuevo.');
      return;
    }

    setTicketNumber(data?.ticket_number ?? null);
    setStatus('success');
    setForm(initialForm);
  };

  return (
    <section id="support" className="relative py-24 lg:py-32 border-t border-white/5">
      <div className="absolute right-0 top-0 -z-10 h-[400px] w-[400px] rounded-full bg-accent-500/10 blur-[100px]" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Soporte"
          title="Estamos aquí para ayudarte, 24/7"
          subtitle="Nuestro equipo de ingenieros responde en menos de 15 minutos. Abre un ticket o consulta las preguntas frecuentes."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          {/* Left: contact channels + FAQ */}
          <div className="lg:col-span-2 space-y-6">
            <div className="glass rounded-2xl p-6">
              <h3 className="font-display text-lg font-bold text-white">Canales de contacto</h3>
              <div className="mt-5 space-y-4">
                <ContactChannel
                  icon={<MessageSquare className="h-5 w-5" />}
                  title="Chat en vivo"
                  detail="Respuesta en menos de 2 minutos"
                  accent="primary"
                />
                <ContactChannel
                  icon={<Phone className="h-5 w-5" />}
                  title="Teléfono"
                  detail="+34 900 000 000 · 24/7"
                  accent="accent"
                />
                <ContactChannel
                  icon={<Mail className="h-5 w-5" />}
                  title="Email"
                  detail="soporte@zyperhost.com"
                  accent="primary"
                />
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <h3 className="font-display text-lg font-bold text-white">Preguntas frecuentes</h3>
              <div className="mt-4 space-y-2">
                {faqs.map((faq, i) => (
                  <div key={i} className="rounded-xl border border-white/5 bg-white/5 overflow-hidden">
                    <button
                      onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm font-medium text-slate-200 hover:bg-white/5"
                    >
                      {faq.q}
                      <span className={`text-slate-500 transition-transform ${openFaq === i ? 'rotate-180' : ''}`}>
                        ▾
                      </span>
                    </button>
                    {openFaq === i && (
                      <p className="px-4 pb-3 text-sm text-slate-400">{faq.a}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: ticket form */}
          <div className="lg:col-span-3">
            <div className="glass rounded-2xl p-6 lg:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-500/15 text-primary-400">
                  <LifeBuoy className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-white">Abrir un ticket de soporte</h3>
                  <p className="text-sm text-slate-400">Recibirás una respuesta por email en menos de 15 minutos.</p>
                </div>
              </div>

              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-success-500/20 bg-success-500/10 p-8 text-center">
                  <CheckCircle2 className="h-12 w-12 text-success-500" />
                  <h4 className="mt-4 font-display text-xl font-bold text-white">¡Ticket enviado!</h4>
                  <p className="mt-2 text-sm text-slate-300">
                    Tu solicitud ha sido registrada correctamente.
                    {ticketNumber && (
                      <span className="mt-1 block font-mono text-primary-400">
                        Nº de ticket: ZH-{String(ticketNumber).padStart(5, '0')}
                      </span>
                    )}
                  </p>
                  <button
                    onClick={() => { setStatus('idle'); setTicketNumber(null); }}
                    className="btn-ghost mt-6"
                  >
                    Abrir otro ticket
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Nombre" required>
                      <input
                        type="text"
                        required
                        minLength={2}
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Tu nombre"
                        className="input"
                      />
                    </Field>
                    <Field label="Email" required>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        placeholder="tucorreo@ejemplo.com"
                        className="input"
                      />
                    </Field>
                  </div>

                  <Field label="Asunto" required>
                    <input
                      type="text"
                      required
                      minLength={3}
                      value={form.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      placeholder="Describe brevemente tu consulta"
                      className="input"
                    />
                  </Field>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Categoría">
                      <select
                        value={form.category}
                        onChange={(e) => handleChange('category', e.target.value)}
                        className="input"
                      >
                        {categories.map((c) => (
                          <option key={c.value} value={c.value} className="bg-ink-800">
                            {c.label}
                          </option>
                        ))}
                      </select>
                    </Field>
                    <Field label="Prioridad">
                      <select
                        value={form.priority}
                        onChange={(e) => handleChange('priority', e.target.value)}
                        className="input"
                      >
                        {priorities.map((p) => (
                          <option key={p.value} value={p.value} className="bg-ink-800">
                            {p.label}
                          </option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field label="Mensaje" required>
                    <textarea
                      required
                      minLength={10}
                      rows={5}
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Cuéntanos con detalle qué necesitas. Incluye dominios, mensajes de error o capturas si es posible."
                      className="input resize-none"
                    />
                  </Field>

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
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enviando…
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        Enviar ticket
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .input {
          width: 100%;
          border-radius: 0.75rem;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(10,15,28,0.6);
          padding: 0.7rem 0.9rem;
          font-size: 0.875rem;
          color: #e2e8f0;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .input:focus {
          outline: none;
          border-color: rgba(51,164,255,0.5);
          box-shadow: 0 0 0 3px rgba(51,164,255,0.15);
        }
        .input::placeholder { color: #64748b; }
      `}</style>
    </section>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-300">
        {label}
        {required && <span className="ml-0.5 text-primary-400">*</span>}
      </span>
      {children}
    </label>
  );
}

function ContactChannel({ icon, title, detail, accent }: { icon: React.ReactNode; title: string; detail: string; accent: 'primary' | 'accent' }) {
  const c = accent === 'primary' ? 'bg-primary-500/15 text-primary-400' : 'bg-accent-500/15 text-accent-400';
  return (
    <div className="flex items-center gap-3">
      <div className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg ${c}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm font-semibold text-white">{title}</p>
        <p className="text-xs text-slate-400">{detail}</p>
      </div>
    </div>
  );
}
