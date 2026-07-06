import { Link } from "react-router";
import {
  UtensilsCrossed, CalendarDays, Star, ChevronRight,
  Clock, MapPin, Users, Wine, Leaf, Flame,
} from "lucide-react";
import { GlassCard, GoldPill } from "../components/GlassCard";
import { GOLD, GOLD_LIGHT, mono, serif, sans } from "../lib/theme";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-5">
      {/* Hero */}
      <div className="relative rounded-3xl overflow-hidden" style={{ height: 260 }}>
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=520&fit=crop&auto=format"
          alt="Velora fine dining interior"
          className="w-full h-full object-cover"
          style={{ filter: "brightness(0.55) saturate(0.8)" }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(13,11,8,0) 30%, rgba(13,11,8,0.85) 100%)" }}
        />
        <div className="absolute top-4 right-4">
          <GoldPill><Star size={9} fill={GOLD} />Michelin ·· Two Stars</GoldPill>
        </div>
        <div className="absolute bottom-5 left-5 right-5">
          <p className="text-xs tracking-widest mb-1" style={{ fontFamily: mono, color: "rgba(201,169,110,0.75)", letterSpacing: "0.14em" }}>
            GOOD EVENING, ELEANOR
          </p>
          <h1 className="text-3xl leading-tight" style={{ fontFamily: serif, color: "#f0e8d8", fontWeight: 400 }}>
            Where every detail<br /><em>speaks softly.</em>
          </h1>
        </div>
      </div>

      {/* Upcoming reservation */}
      <GlassCard glow className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <GoldPill><CalendarDays size={9} />Upcoming</GoldPill>
            <h2 className="mt-2 text-xl" style={{ fontFamily: serif, color: "#f0e8d8", fontWeight: 400 }}>
              Chef&apos;s Tasting Menu
            </h2>
            <p className="text-xs mt-0.5" style={{ fontFamily: mono, color: "rgba(201,169,110,0.7)" }}>
              Table 7 · The Garden Room
            </p>
          </div>
          <div className="flex items-center justify-center rounded-xl" style={{ width: 48, height: 48, background: GOLD_LIGHT, border: "1px solid rgba(201,169,110,0.3)" }}>
            <UtensilsCrossed size={20} style={{ color: GOLD }} strokeWidth={1.4} />
          </div>
        </div>
        <div className="flex gap-4">
          {[{ icon: CalendarDays, text: "Sat, Jul 12" }, { icon: Clock, text: "8:30 PM" }, { icon: Users, text: "2 Guests" }].map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-1.5">
              <Icon size={12} style={{ color: "rgba(201,169,110,0.6)" }} />
              <span className="text-xs" style={{ fontFamily: mono, color: "rgba(240,232,216,0.55)", fontSize: "11px" }}>{text}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 h-px" style={{ background: "linear-gradient(90deg, rgba(201,169,110,0.2), transparent)" }} />
        <button className="mt-3 flex items-center gap-2 text-xs transition-opacity hover:opacity-80" style={{ fontFamily: mono, color: GOLD, letterSpacing: "0.1em" }}>
          VIEW DETAILS <ChevronRight size={12} />
        </button>
      </GlassCard>

      {/* Tonight's specials */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg" style={{ fontFamily: serif, color: "#f0e8d8", fontWeight: 400 }}>Tonight&apos;s Specials</h3>
          <Link to="/menu" className="text-xs" style={{ fontFamily: mono, color: GOLD, letterSpacing: "0.1em" }}>SEE ALL</Link>
        </div>
        <div className="flex flex-col gap-3">
          {[
            { name: "Wagyu A5 Striploin", desc: "Truffle demi-glace · Pommes fondant · Watercress", price: "£98", icon: Flame, img: "https://images.unsplash.com/photo-1558030006-450675393462?w=120&h=120&fit=crop&auto=format" },
            { name: "Cured Sea Bass", desc: "Yuzu beurre blanc · Caviar · Micro shiso", price: "£62", icon: Leaf, img: "https://images.unsplash.com/photo-1519984388953-d2406bc725e1?w=120&h=120&fit=crop&auto=format" },
            { name: "Sommelier's Pairing", desc: "6-course wine flight · Domaine Leflaive & Giacosa", price: "£145", icon: Wine, img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=120&h=120&fit=crop&auto=format" },
          ].map((dish) => (
            <GlassCard key={dish.name} className="p-4">
              <div className="flex gap-3 items-center">
                <div className="relative flex-shrink-0">
                  <img src={dish.img} alt={dish.name} className="rounded-xl object-cover" style={{ width: 64, height: 64, filter: "brightness(0.85) saturate(0.9)", border: "1px solid rgba(201,169,110,0.2)" }} />
                  <div className="absolute -bottom-1 -right-1 flex items-center justify-center rounded-lg" style={{ width: 20, height: 20, background: "#0d0b08", border: "1px solid rgba(201,169,110,0.3)" }}>
                    <dish.icon size={10} style={{ color: GOLD }} />
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-sm font-medium truncate" style={{ fontFamily: serif, color: "#f0e8d8" }}>{dish.name}</span>
                    <span className="flex-shrink-0 text-sm" style={{ fontFamily: mono, color: GOLD }}>{dish.price}</span>
                  </div>
                  <p className="text-xs mt-0.5 leading-relaxed" style={{ color: "rgba(240,232,216,0.45)", fontFamily: sans, fontWeight: 300 }}>{dish.desc}</p>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 gap-3">
        <Link to="/locations">
          <GlassCard className="p-4 h-full">
            <MapPin size={18} style={{ color: GOLD }} strokeWidth={1.4} className="mb-2" />
            <p className="text-sm" style={{ fontFamily: serif, color: "#f0e8d8" }}>Nearby</p>
            <p className="text-xs mt-0.5" style={{ fontFamily: sans, fontWeight: 300, color: "rgba(240,232,216,0.42)" }}>Find a Velora near you</p>
          </GlassCard>
        </Link>
        <Link to="/reviews">
          <GlassCard className="p-4 h-full">
            <Star size={18} style={{ color: GOLD }} strokeWidth={1.4} className="mb-2" />
            <p className="text-sm" style={{ fontFamily: serif, color: "#f0e8d8" }}>Reviews</p>
            <p className="text-xs mt-0.5" style={{ fontFamily: sans, fontWeight: 300, color: "rgba(240,232,216,0.42)" }}>What guests are saying</p>
          </GlassCard>
        </Link>
      </div>

      {/* Ambience */}
      <GlassCard className="overflow-hidden">
        <div className="relative h-36">
          <img src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800&h=300&fit=crop&auto=format" alt="Velora dining room ambience" className="w-full h-full object-cover" style={{ filter: "brightness(0.45) saturate(0.7)" }} />
          <div className="absolute inset-0 flex flex-col justify-end p-5" style={{ background: "linear-gradient(90deg, rgba(13,11,8,0.7) 50%, transparent)" }}>
            <p className="text-xs tracking-widest mb-1" style={{ fontFamily: mono, color: "rgba(201,169,110,0.7)", letterSpacing: "0.14em" }}>VELORA · MAYFAIR</p>
            <p className="text-base" style={{ fontFamily: serif, color: "#f0e8d8", fontStyle: "italic" }}>"A room that breathes."</p>
            <div className="flex items-center gap-1.5 mt-1">
              <MapPin size={10} style={{ color: "rgba(201,169,110,0.6)" }} />
              <span className="text-xs" style={{ fontFamily: mono, color: "rgba(240,232,216,0.45)", fontSize: "10px" }}>14 Mount St, London W1K 2RH</span>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="h-20" />
    </div>
  );
}
