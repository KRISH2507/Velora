import { Heart, UtensilsCrossed } from "lucide-react";
import { GlassCard, GoldPill } from "../components/GlassCard";
import { GOLD, mono, serif, sans, DIM } from "../lib/theme";

const SAVED = [
  { name: "Wagyu A5 Striploin", location: "Mayfair", price: "£98", img: "https://images.unsplash.com/photo-1558030006-450675393462?w=300&h=180&fit=crop&auto=format" },
  { name: "Soufflé au Grand Marnier", location: "Knightsbridge", price: "£18", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=180&fit=crop&auto=format" },
  { name: "Cured Sea Bass", location: "Mayfair", price: "£62", img: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=300&h=180&fit=crop&auto=format" },
];

export default function SavedPage() {
  return (
    <div className="flex flex-col gap-5">
      <div>
        <GoldPill><Heart size={9} />Saved</GoldPill>
        <h2 className="mt-2 text-2xl" style={{ fontFamily: serif, color: "#f0e8d8", fontWeight: 400 }}>Your favourites</h2>
      </div>
      {SAVED.map((item) => (
        <GlassCard key={item.name} className="overflow-hidden">
          <div className="relative h-28">
            <img src={item.img} alt={item.name} className="w-full h-full object-cover" style={{ filter: "brightness(0.55) saturate(0.8)" }} />
            <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(13,11,8,0.85) 35%, transparent)" }} />
            <div className="absolute inset-0 flex flex-col justify-center px-5">
              <p className="text-xs mb-0.5" style={{ fontFamily: mono, color: "rgba(201,169,110,0.65)", fontSize: "9px", letterSpacing: "0.1em" }}>{item.location.toUpperCase()}</p>
              <p className="text-base" style={{ fontFamily: serif, color: "#f0e8d8" }}>{item.name}</p>
              <p style={{ fontFamily: mono, color: GOLD, fontSize: "13px", marginTop: 2 }}>{item.price}</p>
            </div>
            <button className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "rgba(201,169,110,0.15)", border: "1px solid rgba(201,169,110,0.25)" }}>
              <Heart size={13} fill={GOLD} style={{ color: GOLD }} />
            </button>
          </div>
        </GlassCard>
      ))}
      {SAVED.length === 0 && (
        <GlassCard className="p-10 flex flex-col items-center gap-3">
          <UtensilsCrossed size={32} style={{ color: "rgba(201,169,110,0.3)" }} strokeWidth={1} />
          <p className="text-sm text-center" style={{ fontFamily: serif, color: DIM, fontStyle: "italic" }}>No saved items yet</p>
        </GlassCard>
      )}
      <div className="h-20" />
    </div>
  );
}
