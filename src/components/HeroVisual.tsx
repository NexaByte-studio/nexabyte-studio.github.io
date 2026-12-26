import React from 'react';

/**
 * Enhanced frosted-glass, CSS & SVG abstract 3D-inspired digital hero visual.
 * Respects prefers-reduced-motion via global CSS rules.
 */
export const HeroVisual: React.FC = () => {
  return (
    <div
      className="relative mx-auto flex h-[320px] w-full max-w-[460px] items-center justify-center sm:h-[400px] lg:h-[460px] lg:max-w-[500px]"
      aria-hidden="true"
    >
      {/* Ambient soft blue/cyan luminous glow */}
      <div className="hero-orb pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(37,99,235,0.34)_0%,rgba(54,201,255,0.16)_40%,transparent_72%)] blur-2xl" />

      {/* Outer orbital ring with traveling cyan spark */}
      <div className="hero-ring-slow pointer-events-none absolute h-[284px] w-[284px] rounded-full border border-[#36C9FF]/20 sm:h-[364px] sm:w-[364px] lg:h-[416px] lg:w-[416px]">
        <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#36C9FF] shadow-[0_0_18px_rgba(54,201,255,1)]" />
        <span className="absolute bottom-7 right-6 h-2 w-2 rounded-full bg-[#2563EB] shadow-[0_0_12px_rgba(37,99,235,0.9)]" />
      </div>

      {/* Counter-rotating inner dashed orbital ring */}
      <div className="hero-ring-reverse pointer-events-none absolute h-[248px] w-[248px] rounded-full border border-dashed border-[#2563EB]/30 sm:h-[318px] sm:w-[318px] lg:h-[362px] lg:w-[362px]">
        <span className="absolute left-6 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-white/80 shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
      </div>

      {/* Tilted elliptical tech ring */}
      <div className="pointer-events-none absolute h-[220px] w-[286px] -rotate-12 rounded-[100%] border border-[#36C9FF]/25 sm:h-[270px] sm:w-[388px] lg:h-[304px] lg:w-[440px]" />

      {/* Core multi-layer glassmorphic geometric cube / prism composition */}
      <div className="hero-float relative flex h-[220px] w-[220px] items-center justify-center sm:h-[272px] sm:w-[272px]">
        {/* Back frosted offset plate */}
        <div className="absolute inset-2 rotate-12 rounded-3xl border border-[#36C9FF]/25 bg-[linear-gradient(135deg,rgba(37,99,235,0.16),rgba(16,24,43,0.38))] shadow-[0_18px_50px_-18px_rgba(37,99,235,0.45)] backdrop-blur-md" />

        {/* Secondary counter-tilted frosted shimmer pane */}
        <div className="absolute inset-5 -rotate-6 rounded-3xl border border-white/10 bg-[#10182B]/28 backdrop-blur-sm" />

        {/* Main glass prism panel */}
        <div className="glass-card relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border-white/15 shadow-[0_28px_80px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.18)]">
          {/* Specular diagonal gloss highlight */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(125deg,rgba(255,255,255,0.1)_0%,transparent_34%,transparent_66%,rgba(54,201,255,0.08)_100%)]" />

          {/* Subtle inner circuit grid */}
          <svg
            viewBox="0 0 260 260"
            className="relative z-10 h-full w-full opacity-95"
            fill="none"
          >
            <defs>
              <linearGradient id="hv-edge" x1="20" y1="20" x2="240" y2="240" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#36C9FF" stopOpacity="1" />
                <stop offset="50%" stopColor="#2563EB" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#36C9FF" stopOpacity="0.28" />
              </linearGradient>
              <linearGradient id="hv-plane-a" x1="130" y1="44" x2="62" y2="176" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#080D1B" stopOpacity="0.58" />
              </linearGradient>
              <linearGradient id="hv-plane-b" x1="130" y1="44" x2="198" y2="176" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#36C9FF" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#10182B" stopOpacity="0.62" />
              </linearGradient>
              <pattern id="hv-dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="1" cy="1" r="1" fill="#94A3B8" fillOpacity="0.22" />
              </pattern>
            </defs>

            <rect width="260" height="260" fill="url(#hv-dots)" />

            {/* Subtle diagonal circuit lines */}
            <path d="M0 64H44L68 88" stroke="#36C9FF" strokeOpacity="0.45" strokeWidth="1.2" />
            <circle cx="68" cy="88" r="2.6" fill="#36C9FF" />
            <path d="M260 196H214L192 174" stroke="#36C9FF" strokeOpacity="0.45" strokeWidth="1.2" />
            <circle cx="192" cy="174" r="2.6" fill="#36C9FF" />

            {/* Isometric 3D wireframe cube */}
            <polygon points="130,46 198,85 130,124 62,85" fill="#36C9FF" fillOpacity="0.16" stroke="url(#hv-edge)" strokeWidth="1.6" />
            <polygon points="62,85 130,124 130,202 62,163" fill="url(#hv-plane-a)" stroke="#2563EB" strokeOpacity="0.75" strokeWidth="1.4" />
            <polygon points="198,85 130,124 130,202 198,163" fill="url(#hv-plane-b)" stroke="#36C9FF" strokeOpacity="0.68" strokeWidth="1.4" />

            {/* Inner precision geometric core (echoes NexByte N mark) */}
            <path
              d="M104 150V108H116L144 140V108H156V150H144L116 118V150H104Z"
              fill="#FFFFFF"
              fillOpacity="0.95"
            />
            <rect x="104" y="108" width="6" height="6" fill="#36C9FF" />
            <rect x="150" y="144" width="6" height="6" fill="#36C9FF" />

            {/* Luminous vertices */}
            <circle cx="130" cy="46" r="3.4" fill="#36C9FF" />
            <circle cx="198" cy="85" r="2.8" fill="#FFFFFF" />
            <circle cx="62" cy="85" r="2.8" fill="#FFFFFF" />
            <circle cx="130" cy="202" r="3.4" fill="#2563EB" />
          </svg>
        </div>

        {/* Floating frosted glass chip badge - Top Right */}
        <div className="glass-pill hero-float-delayed absolute -right-5 -top-4 rounded-xl px-3.5 py-2 sm:-right-8 sm:-top-5">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#36C9FF] shadow-[0_0_8px_rgba(54,201,255,0.9)]" />
            <span className="text-[11px] font-medium tracking-wide text-slate-100">
              UI Architecture
            </span>
          </div>
        </div>

        {/* Floating frosted glass chip badge - Bottom Left */}
        <div className="glass-pill hero-float-slow absolute -bottom-4 -left-5 rounded-xl px-3.5 py-2 sm:-bottom-6 sm:-left-9">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#2563EB] shadow-[0_0_8px_rgba(37,99,235,0.9)]" />
            <span className="text-[11px] font-medium tracking-wide text-slate-100">
              Performance First
            </span>
          </div>
        </div>

        {/* Subtle geometric floating pixel accents */}
        <span className="hero-float-delayed pointer-events-none absolute -left-8 top-10 h-3 w-3 rounded-[2px] border border-[#36C9FF]/70 bg-[#36C9FF]/20 backdrop-blur-sm" />
        <span className="hero-float-slow pointer-events-none absolute -right-6 bottom-16 h-2.5 w-2.5 rounded-[2px] bg-[#2563EB]/80 shadow-[0_0_10px_rgba(37,99,235,0.75)]" />
      </div>
    </div>
  );
};
