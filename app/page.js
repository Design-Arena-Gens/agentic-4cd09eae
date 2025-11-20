import Link from "next/link";

export default function HomePage() {
  return (
    <div className="relative">
      <section className="relative overflow-hidden rounded-2xl glass p-10 md:p-16">
        <div className="absolute inset-0 pointer-events-none">
          <svg className="absolute -right-24 -top-24 opacity-30" width="420" height="420" viewBox="0 0 400 400" aria-hidden="true">
            <defs>
              <linearGradient id="g2" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="100%" stopColor="#1e3a8a" />
              </linearGradient>
            </defs>
            <circle cx="200" cy="200" r="180" fill="none" stroke="url(#g2)" strokeWidth="2" />
            <circle cx="200" cy="200" r="120" fill="none" stroke="url(#g2)" strokeWidth="2" opacity="0.7" />
            <circle cx="200" cy="200" r="60" fill="none" stroke="url(#g2)" strokeWidth="2" opacity="0.5" />
          </svg>
        </div>

        <div className="relative max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-bloq-900">
            Build the quantum future at bloq
          </h1>
          <p className="mt-6 text-lg text-bloq-800/80">
            We?re a quantum computing company advancing algorithms, software, and hardware control to make
            quantum advantage practical and accessible.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/jobs" className="btn-primary">View open roles</Link>
            <a href="#about" className="btn-outline">Learn more</a>
          </div>
        </div>
      </section>

      <section id="about" className="mt-16 grid gap-6 md:grid-cols-3">
        {[
          { title: "Algorithms", text: "Designing error-resilient quantum algorithms for real-world problems." },
          { title: "Software", text: "Developer tools and compilers that accelerate quantum workflows." },
          { title: "Systems", text: "Control, calibration, and orchestration for scale." },
        ].map((c) => (
          <div key={c.title} className="glass rounded-xl p-6">
            <h3 className="text-xl font-semibold text-bloq-900">{c.title}</h3>
            <p className="mt-2 text-bloq-800/80">{c.text}</p>
          </div>
        ))}
      </section>

      <section className="mt-16 glass rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-semibold text-bloq-900">We?re hiring across teams</h2>
          <p className="mt-2 text-bloq-800/80">
            Explore assignments tailored to each role and show us how you think.
          </p>
        </div>
        <Link href="/jobs" className="btn-primary">Explore roles</Link>
      </section>
    </div>
  );
}

