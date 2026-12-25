export default function Loading({ progress, label = "Preparing your voyage..." }) {
  const hasProgress = Number.isFinite(progress);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={hasProgress ? \`Loading \${Math.round(progress)} percent\` : "Loading"}
      className="fixed inset-0 z-[100] flex min-h-screen items-center justify-center overflow-hidden bg-[#101b2c] px-6 text-[#fff4dc]"
    >
      <div aria-hidden="true" className="absolute inset-0 opacity-20">
        <div className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-[#c92525] blur-[100px]" />
        <div className="absolute -right-20 bottom-1/4 h-72 w-72 rounded-full bg-[#e2b85b] blur-[110px]" />
      </div>
      <div className="relative z-10 w-full max-w-sm text-center">
        <div className="voyage-brand-mark mx-auto mb-7 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#e2b85b] bg-[#f8f3e8] shadow-[0_0_35px_rgba(226,189,126,0.18)]">
          <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden="true">
            <path d="M8 17c2-6 8-10 16-10s14 4 16 10H8Z" fill="#e6b84d" stroke="#171717" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M12 16h24" stroke="#c92525" strokeWidth="3.5" />
            <path d="M24 18c-8 0-13 5-13 12 0 6 5 10 13 10s13-4 13-10c0-7-5-12-13-12Z" fill="#fffdf8" stroke="#171717" strokeWidth="2.2" />
            <circle cx="19" cy="28" r="3" fill="#171717" />
            <circle cx="29" cy="28" r="3" fill="#171717" />
            <path d="M21 35h6" stroke="#171717" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.38em] text-[#e2b85b]">Chetra Portfolio</p>
        <p className="mb-7 font-serif text-2xl font-bold tracking-wide">Preparing the voyage</p>
        <div className="h-2 overflow-hidden rounded-full border border-[#e2b85b]/40 bg-[#fff4dc]/10 p-[2px]" aria-hidden="true">
          <div
            className={\`h-full rounded-full bg-gradient-to-r from-[#a83227] via-[#c92525] to-[#e2b85b] transition-[width] duration-300 ease-out \${hasProgress ? "" : "w-1/3 animate-pulse"}\`}
            style={hasProgress ? { width: \`\${Math.max(0, Math.min(100, progress))}%\` } : undefined}
          />
        </div>
        <div className="mt-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-[#d9c9a9]/75">
          <span>{label}</span>
          {hasProgress && <span>{Math.round(progress)}%</span>}
        </div>
      </div>
    </div>
  );
}
