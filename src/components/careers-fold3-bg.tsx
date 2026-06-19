/* Replicated visual background from Why FinEdge → Fold 2 (OperatingSystemVisual).
   Pure decorative layer — pointer-events:none, aria-hidden. */
import type { PropsWithChildren } from "react";

export function CareersFold3Bg({ children, className = "" }: PropsWithChildren<{ className?: string }>) {
  return (
    <div className={`relative overflow-hidden bg-background ${className}`}>
      {/* Ambient SVG — circuit traces (TL), hexagons (TR), wave field (bottom) */}
      <svg
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        viewBox="0 0 1600 1000"
        preserveAspectRatio="xMidYMid slice"
        style={{
          maskImage:
            "radial-gradient(ellipse 95% 90% at 50% 55%, rgba(0,0,0,1) 30%, rgba(0,0,0,0.55) 75%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 95% 90% at 50% 55%, rgba(0,0,0,1) 30%, rgba(0,0,0,0.55) 75%, rgba(0,0,0,0) 100%)",
        }}
      >
        <defs>
          <linearGradient id="cf3-trace" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2F6B56" stopOpacity="0" />
            <stop offset="20%" stopColor="#2F6B56" stopOpacity="0.55" />
            <stop offset="80%" stopColor="#2F6B56" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#2F6B56" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="cf3-hex" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2F6B56" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#2F6B56" stopOpacity="0.15" />
          </linearGradient>
          <linearGradient id="cf3-wave" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2F6B56" stopOpacity="0" />
            <stop offset="35%" stopColor="#2F6B56" stopOpacity="0.55" />
            <stop offset="65%" stopColor="#2F6B56" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#2F6B56" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Circuit traces — top-left cluster */}
        <g
          stroke="url(#cf3-trace)"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          opacity="0.6"
        >
          <path d="M0 120 H140 L180 160 H320 L360 120 H520" />
          <path d="M0 180 H90 L130 220 H260 L300 180 H460" />
          <path d="M0 240 H60 L100 280 H220" />
          <path d="M0 310 H180 L220 270 H360 L400 310 H540" />
          <path d="M0 380 H120 L160 340 H300" />
          <path d="M0 450 H80 L120 490 H240 L280 450 H420" />
          <path d="M60 0 V90 L100 130 V190" />
          <path d="M180 0 V60 L220 100 V160" />
          <path d="M300 0 V100 L340 140 V210" />
          <path d="M420 0 V70 L460 110 V180" />
        </g>
        <g fill="#2F6B56" opacity="0.65">
          <circle cx="100" cy="130" r="3" />
          <circle cx="220" cy="100" r="3" />
          <circle cx="340" cy="140" r="3" />
          <circle cx="180" cy="160" r="2.6" />
          <circle cx="300" cy="180" r="2.6" />
          <circle cx="130" cy="220" r="2.6" />
          <circle cx="260" cy="220" r="2.6" />
          <circle cx="220" cy="270" r="2.6" />
          <circle cx="360" cy="310" r="2.6" />
          <circle cx="160" cy="340" r="2.6" />
          <circle cx="120" cy="490" r="2.6" />
          <circle cx="280" cy="450" r="2.6" />
        </g>
        <g fill="none" stroke="#2F6B56" strokeWidth="1" opacity="0.5">
          <rect x="200" y="245" width="34" height="14" rx="2" />
          <rect x="370" y="125" width="22" height="22" rx="2" />
          <rect x="80" y="410" width="40" height="12" rx="2" />
        </g>

        {/* Hexagon honeycomb — top-right */}
        <g
          stroke="url(#cf3-hex)"
          strokeWidth="1.1"
          fill="none"
          opacity="0.7"
          transform="translate(1080 40)"
        >
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(84 48)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(168 0)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(252 48)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(336 0)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(168 96)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(252 144)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(84 144)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(336 96)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(420 48)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(168 192)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(336 192)" />
          <polygon points="42,0 84,24 84,72 42,96 0,72 0,24" transform="translate(252 240)" />
        </g>

        {/* Wave field — bottom */}
        <g stroke="url(#cf3-wave)" strokeWidth="0.8" fill="none" opacity="0.55">
          {Array.from({ length: 28 }).map((_, i) => {
            const offset = i * 8;
            return (
              <path
                key={i}
                d={`M -50 ${720 + offset} C 280 ${600 + offset}, 720 ${940 + offset}, 1100 ${720 + offset} S 1500 ${640 + offset}, 1700 ${780 + offset}`}
              />
            );
          })}
        </g>
        <g stroke="#2F6B56" strokeWidth="0.6" fill="none" opacity="0.28">
          {Array.from({ length: 22 }).map((_, i) => {
            const offset = i * 6;
            return (
              <path
                key={`b-${i}`}
                d={`M -80 ${820 + offset} C 200 ${720 + offset}, 540 ${1000 + offset}, 900 ${820 + offset}`}
              />
            );
          })}
        </g>
      </svg>

      {/* Atmospheric colour wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(60% 50% at 20% 20%, rgba(127,209,185,0.18), transparent 55%), radial-gradient(60% 50% at 80% 80%, rgba(212,200,236,0.20), transparent 55%)",
        }}
      />
      {/* Bottom fade — smooths into the page background below */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 sm:h-40"
        style={{
          background:
            "linear-gradient(to top, hsl(var(--background)) 0%, hsl(var(--background)/0.85) 30%, hsl(var(--background)/0.45) 65%, hsl(var(--background)/0) 100%)",
        }}
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
