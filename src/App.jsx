import veselLogo from './assets/vesel-logo.jpg'

// Drop your actual links here:
const SOCIAL_LINKS = [
  {
    name: 'WhatsApp Community',
    subtitle: 'Join for drops, restocks & orders',
    href: 'https://wa.me/message/LLPXHCYTQUKFH1',
    accent: 'hover:border-emerald-500/60 hover:shadow-[0_0_25px_rgba(16,185,129,0.2)]',
    iconBg: 'bg-emerald-500/15 text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.12c-.24.68-1.41 1.3-1.95 1.38-.5.07-1.13.1-1.82-.12-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.93-4.37-.14-.19-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1-2.41.26-.29.57-.36.76-.36.19 0 .38 0 .55.01.18.01.42-.07.65.49.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.12.59.17.29.75 1.24 1.62 2.01 1.11.99 2.05 1.3 2.34 1.44.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.38-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    subtitle: '@veselparfums • Explore our scents',
    href: 'https://www.instagram.com/veselparfumsbd?cnvx=MTRqNWJhM2xzbWJ5bA==',
    accent: 'hover:border-pink-500/60 hover:shadow-[0_0_25px_rgba(236,72,153,0.2)]',
    iconBg: 'bg-pink-500/15 text-pink-400 group-hover:bg-gradient-to-tr group-hover:from-amber-500 group-hover:via-pink-500 group-hover:to-purple-500 group-hover:text-white',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: 'Facebook Page',
    subtitle: 'Follow updates & message us directly',
    href: 'https://www.facebook.com/share/1LGhKwCcQW/',
    accent: 'hover:border-blue-500/60 hover:shadow-[0_0_25px_rgba(59,130,246,0.2)]',
    iconBg: 'bg-blue-500/15 text-blue-400 group-hover:bg-blue-600 group-hover:text-white',
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.324V1.325C24 .597 23.403 0 22.675 0z" />
      </svg>
    ),
  },
]

export default function App() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-5 py-12 bg-[#03070e] overflow-hidden selection:bg-orange-500/30 selection:text-orange-200">
      {/* Ambient sunset & ocean background glows matching the logo */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-orange-600/15 blur-[120px]" />
        <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-blue-900/30 blur-[120px]" />
      </div>

      {/* Main Portal Card */}
      <main className="relative z-10 w-full max-w-md flex flex-col items-center text-center">
        {/* Brand Logo */}
        <div className="relative mb-6 group">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600/40 via-orange-500/40 to-rose-500/40 blur-lg opacity-60 group-hover:opacity-100 transition duration-500" />
          <div className="relative w-36 h-36 rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl">
            <img
              src={veselLogo}
              alt="VESEL Parfums Logo"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Brand Heading & Tagline */}
        <h1 className="text-3xl font-bold tracking-[0.22em] text-transparent bg-clip-text bg-gradient-to-r from-orange-300 via-amber-200 to-rose-300">
          VESEL
        </h1>
        <p className="text-[11px] uppercase tracking-[0.45em] text-slate-400 mt-1">
          Parfums
        </p>
        <p className="mt-3 text-sm italic text-slate-300/90 font-light tracking-wide">
          “Every Scent, a Voyage”
        </p>

        {/* Divider */}
        <div className="w-full flex items-center gap-3 my-7">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <span className="text-[10px] uppercase tracking-[0.28em] text-orange-300/80 font-medium">
            Connect With Us
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        </div>

        {/* Social Media Buttons */}
        <div className="w-full flex flex-col gap-3.5">
          {SOCIAL_LINKS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex items-center gap-4 w-full p-4 rounded-xl bg-white/[0.04] backdrop-blur-md border border-white/10 transition-all duration-300 hover:-translate-y-0.5 ${item.accent}`}
            >
              <div
                className={`flex items-center justify-center w-12 h-12 rounded-lg transition-all duration-300 shrink-0 ${item.iconBg}`}
              >
                {item.icon}
              </div>

              <div className="flex flex-col items-start text-left flex-1 min-w-0">
                <span className="text-sm font-semibold text-slate-100 tracking-wide">
                  {item.name}
                </span>
                <span className="text-xs text-slate-400 truncate w-full">
                  {item.subtitle}
                </span>
              </div>

              <svg
                className="w-4 h-4 text-slate-500 group-hover:text-orange-300 group-hover:translate-x-1 transition-all shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </a>
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-10 text-center">
          <p className="text-[11px] tracking-[0.18em] uppercase text-slate-500">
            © {new Date().getFullYear()} VESEL Parfums
          </p>
        </footer>
      </main>
    </div>
  )
}