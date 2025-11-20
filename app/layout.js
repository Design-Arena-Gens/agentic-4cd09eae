import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "bloq | Careers",
  description: "Join bloq and build the quantum future.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <div className="pointer-events-none fixed inset-0 grid-overlay"></div>
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>

        <header className="sticky top-0 z-40 backdrop-blur bg-white/50 border-b border-bloq-100">
          <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <svg width="36" height="36" viewBox="0 0 100 100" className="drop-shadow" aria-hidden="true">
                <defs>
                  <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
                    <stop offset="0%" stopColor="#60a5fa" />
                    <stop offset="100%" stopColor="#1e3a8a" />
                  </linearGradient>
                </defs>
                <rect x="10" y="10" width="80" height="80" rx="12" fill="url(#g)" />
                <circle cx="50" cy="50" r="22" fill="white" opacity="0.92" />
                <circle cx="50" cy="50" r="10" fill="url(#g)" />
              </svg>
              <span className="text-xl font-semibold tracking-wide text-bloq-800">bloq</span>
            </Link>
            <nav className="flex items-center gap-2">
              <Link href="/jobs" className="btn-outline">Open Roles</Link>
              <a href="#about" className="btn-outline">About</a>
            </nav>
          </div>
        </header>

        <main className="mx-auto max-w-7xl px-6 py-10">{children}</main>

        <footer className="border-t border-bloq-100 bg-white/60 backdrop-blur">
          <div className="mx-auto max-w-7xl px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-bloq-700/80">? {new Date().getFullYear()} bloq. Building the quantum era.</p>
            <div className="flex gap-4 text-sm">
              <Link href="/jobs" className="text-bloq-700 hover:text-bloq-900">Careers</Link>
              <a href="#about" className="text-bloq-700 hover:text-bloq-900">About</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

