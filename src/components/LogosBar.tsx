const logos = ['TechCorp', 'NovaSoft', 'CloudPeak', 'DataFlow', 'ByteWise', 'NetPrime', 'QuantumLabs', 'StackHub'];

export function LogosBar() {
  return (
    <section className="border-y border-white/5 bg-ink-800/40 py-10">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <p className="mb-6 text-center text-sm font-medium uppercase tracking-wider text-slate-500">
          Empresas que confían en ZyperHost
        </p>
        <div className="relative overflow-hidden">
          <div className="flex w-max animate-marquee items-center gap-12">
            {[...logos, ...logos].map((logo, i) => (
              <span
                key={i}
                className="font-display text-xl font-bold text-slate-600 whitespace-nowrap transition-colors hover:text-slate-400"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
