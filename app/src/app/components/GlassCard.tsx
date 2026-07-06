import { GOLD, glassStyle, glassGlowStyle } from "../lib/theme";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  style?: React.CSSProperties;
}

export function GlassCard({ children, className = "", glow = false, style }: GlassCardProps) {
  return (
    <div
      className={`relative rounded-2xl overflow-hidden ${className}`}
      style={{ ...(glow ? glassGlowStyle : glassStyle), ...style }}
    >
      <div
        className="absolute top-0 left-6 right-6 h-px pointer-events-none"
        style={{
          background: `linear-gradient(90deg, transparent, rgba(201,169,110,0.5) 40%, rgba(201,169,110,0.5) 60%, transparent)`,
        }}
      />
      {children}
    </div>
  );
}

export function GoldPill({ children }: { children: React.ReactNode }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs tracking-widest uppercase"
      style={{
        background: "rgba(201,169,110,0.13)",
        color: GOLD,
        border: "1px solid rgba(201,169,110,0.3)",
        fontFamily: "'DM Mono', monospace",
        letterSpacing: "0.12em",
      }}
    >
      {children}
    </span>
  );
}
