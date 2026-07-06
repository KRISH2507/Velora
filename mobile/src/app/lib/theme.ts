export const GOLD = "#c9a96e";
export const GOLD_LIGHT = "rgba(201, 169, 110, 0.13)";
export const GOLD_BORDER = "rgba(201, 169, 110, 0.22)";
export const SURFACE = "rgba(255, 248, 230, 0.055)";
export const DIM = "rgba(240, 232, 216, 0.42)";
export const BG = "#0d0b08";

export const serif = "'Playfair Display', serif";
export const sans = "'DM Sans', sans-serif";
export const mono = "'DM Mono', monospace";

export const glassStyle = {
  background: SURFACE,
  backdropFilter: "blur(24px) saturate(140%)",
  WebkitBackdropFilter: "blur(24px) saturate(140%)",
  border: `1px solid ${GOLD_BORDER}`,
  boxShadow: `0 0 0 1px rgba(255,248,230,0.04) inset, 0 8px 32px rgba(0,0,0,0.4)`,
} as React.CSSProperties;

export const glassGlowStyle = {
  ...glassStyle,
  boxShadow: `0 0 0 1px rgba(201,169,110,0.08) inset, 0 8px 48px rgba(0,0,0,0.45), 0 0 60px rgba(201,169,110,0.06)`,
} as React.CSSProperties;
