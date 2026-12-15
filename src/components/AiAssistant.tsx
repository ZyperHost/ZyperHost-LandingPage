import { Bot, Sparkles, ArrowRight, MessageSquareText, Zap, ShieldCheck } from 'lucide-react';
import { SectionHeading } from './SectionHeading';

const AI_URL = 'https://ai.zyperhost.com';

const highlights = [
  { icon: <Zap className="h-4 w-4" />, text: 'Respuestas al instante, 24/7' },
  { icon: <MessageSquareText className="h-4 w-4" />, text: 'Te ayuda a elegir el plan ideal' },
  { icon: <ShieldCheck className="h-4 w-4" />, text: 'Diagnóstico técnico inicial' },
];

export function AiAssistant() {
  return (
    <section id="ai" className="relative py-24 lg:py-32">
      <div className="absolute left-1/2 top-1/2 -z-10 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-500/10 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Asistente IA"
          title="Habla con nuestra IA"
          subtitle="Nuestro asistente inteligente resuelve tus dudas sobre hosting, servidores y autoalojamiento en segundos."
        />

        <div className="mx-auto mt-12 max-w-3xl">
          <div className="relative overflow-hidden rounded-2xl border border-primary-500/25 bg-gradient-to-br from-primary-500/15 via-ink-800/80 to-accent-500/10 p-8 text-center lg:p-12">
            <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-accent-500/15 blur-3xl" />

            <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-500/20 text-primary-300 shadow-lg shadow-primary-500/20">
              <Bot className="h-8 w-8" />
              <span className="absolute -right-1 -top-1 flex h-4 w-4">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success-500 opacity-60" />
                <span className="relative inline-flex h-4 w-4 rounded-full border-2 border-ink-900 bg-success-500" />
              </span>
            </div>

            <h3 className="relative mt-6 font-display text-2xl font-bold text-white">
              ZyperAI está en línea
            </h3>
            <p className="relative mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-300">
              Pregúntale qué plan encaja con tu proyecto, cómo migrar tu web o qué
              necesitas para montar tu propia nube. Sin esperas y sin tickets.
            </p>

            <div className="relative mt-6 flex flex-wrap items-center justify-center gap-2">
              {highlights.map((h) => (
                <span
                  key={h.text}
                  className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                >
                  <span className="text-primary-400">{h.icon}</span>
                  {h.text}
                </span>
              ))}
            </div>

            <a
              href={AI_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-8 inline-flex items-center gap-2 rounded-xl bg-primary-500 px-8 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:bg-primary-400 hover:shadow-primary-500/40"
            >
              <Sparkles className="h-4 w-4" />
              Hablar con la IA ahora
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
