export default function Header({ resultCount }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2.5 group">
          <svg className="w-8 h-8 transition-transform duration-300 group-hover:rotate-12" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" stroke="url(#hLogoGrad)" strokeWidth="2.5" />
            <circle cx="13" cy="14" r="6" stroke="url(#hLogoGrad)" strokeWidth="2" />
            <line x1="17.5" y1="18.5" x2="23" y2="24" stroke="url(#hLogoGrad)" strokeWidth="2.5" strokeLinecap="round" />
            <defs>
              <linearGradient id="hLogoGrad" x1="0" y1="0" x2="32" y2="32">
                <stop stopColor="#a78bfa" />
                <stop offset="1" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>
          <span className="text-lg font-bold font-display tracking-tight">
            Stock<span className="gradient-text">Lens</span>
          </span>
        </a>

        {/* Result count badge */}
        {resultCount > 0 && (
          <div className="animate-fade-in">
            <span className="info-badge">
              <svg className="w-3.5 h-3.5 text-cyan-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
              {resultCount.toLocaleString()} results
            </span>
          </div>
        )}
      </div>
    </header>
  );
}
