import { useState } from "react";
import { MapPin, Clock, Phone, Star, ChevronRight, Navigation } from "lucide-react";
import { GlassCard, GoldPill } from "../components/GlassCard";
import { GOLD, GOLD_LIGHT, mono, serif, sans, DIM } from "../lib/theme";

const LOCATIONS = [
  {
    id: 1,
    name: "Velora Mayfair",
    address: "14 Mount Street, London W1K 2RH",
    distance: "0.3 mi",
    status: "Open",
    closes: "Closes 23:00",
    phone: "+44 20 7629 0400",
    rating: 4.9,
    reviews: 312,
    img: "https://images.unsplash.com/photo-1578474846511-04ba529f0b88?w=600&h=300&fit=crop&auto=format",
    tags: ["Flagship", "Private Dining", "Bar"],
    seats: 68,
    chef: "Aurélien Voss",
  },
  {
    id: 2,
    name: "Velora Knightsbridge",
    address: "Sloane Square, London SW1X 9BZ",
    distance: "1.1 mi",
    status: "Open",
    closes: "Closes 22:30",
    phone: "+44 20 7584 8811",
    rating: 4.8,
    reviews: 201,
    img: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=600&h=300&fit=crop&auto=format",
    tags: ["Terrace", "Tasting Menu"],
    seats: 44,
    chef: "Sophie Laurent",
  },
  {
    id: 3,
    name: "Velora City",
    address: "1 Cornhill, London EC3V 3ND",
    distance: "3.4 mi",
    status: "Open",
    closes: "Closes 22:00",
    phone: "+44 20 7626 3000",
    rating: 4.7,
    reviews: 158,
    img: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=600&h=300&fit=crop&auto=format",
    tags: ["Lunch Menu", "Wine Bar"],
    seats: 52,
    chef: "Thomas Reid",
  },
  {
    id: 4,
    name: "Velora Shoreditch",
    address: "45 Curtain Road, London EC2A 3PT",
    distance: "4.2 mi",
    status: "Closed",
    closes: "Opens 18:00",
    phone: "+44 20 7739 5400",
    rating: 4.6,
    reviews: 94,
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=300&fit=crop&auto=format",
    tags: ["Modern Menu", "Cocktail Bar"],
    seats: 38,
    chef: "Priya Nair",
  },
];

export default function LocationsPage() {
  const [selected, setSelected] = useState<number | null>(1);

  const activeLocation = LOCATIONS.find((l) => l.id === selected);

  return (
    <div className="flex flex-col gap-5">
      <div>
        <GoldPill><MapPin size={9} />Nearby</GoldPill>
        <h2 className="mt-2 text-2xl" style={{ fontFamily: serif, color: "#f0e8d8", fontWeight: 400 }}>Velora Locations</h2>
        <p className="mt-1 text-xs" style={{ fontFamily: sans, fontWeight: 300, color: DIM }}>Near Mayfair, London · 4 venues within 5 miles</p>
      </div>

      {/* Map placeholder */}
      <div
        className="relative rounded-2xl overflow-hidden"
        style={{ height: 180, background: "#111009", border: "1px solid rgba(201,169,110,0.18)" }}
      >
        {/* Stylised map grid */}
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M 28 0 L 0 0 0 28" fill="none" stroke="#c9a96e" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          {/* Road lines */}
          <line x1="0" y1="90" x2="100%" y2="90" stroke="#c9a96e" strokeWidth="1.5" opacity="0.4" />
          <line x1="0" y1="130" x2="100%" y2="130" stroke="#c9a96e" strokeWidth="0.8" opacity="0.2" />
          <line x1="120" y1="0" x2="120" y2="100%" stroke="#c9a96e" strokeWidth="1" opacity="0.3" />
          <line x1="220" y1="0" x2="220" y2="100%" stroke="#c9a96e" strokeWidth="0.6" opacity="0.2" />
          <line x1="310" y1="0" x2="310" y2="100%" stroke="#c9a96e" strokeWidth="0.8" opacity="0.25" />
        </svg>
        {/* Location pins */}
        {[
          { id: 1, x: "35%", y: "48%" },
          { id: 2, x: "55%", y: "62%" },
          { id: 3, x: "72%", y: "38%" },
          { id: 4, x: "82%", y: "58%" },
        ].map((pin) => (
          <button
            key={pin.id}
            onClick={() => setSelected(pin.id)}
            className="absolute -translate-x-1/2 -translate-y-full transition-all duration-200"
            style={{ left: pin.x, top: pin.y }}
          >
            <div
              className="flex flex-col items-center"
              style={{ filter: selected === pin.id ? "drop-shadow(0 0 8px rgba(201,169,110,0.6))" : "none" }}
            >
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center"
                style={{ background: selected === pin.id ? GOLD : "rgba(201,169,110,0.3)", border: "2px solid rgba(201,169,110,0.6)" }}
              >
                <MapPin size={9} style={{ color: selected === pin.id ? "#0d0b08" : GOLD }} />
              </div>
              <div className="w-px h-2" style={{ background: "rgba(201,169,110,0.5)" }} />
            </div>
          </button>
        ))}
        {/* Your location */}
        <div className="absolute" style={{ left: "38%", top: "50%" }}>
          <div className="w-3 h-3 rounded-full" style={{ background: "#4a9eff", border: "2px solid rgba(74,158,255,0.4)", boxShadow: "0 0 12px rgba(74,158,255,0.5)" }} />
        </div>
        {/* Label */}
        <div className="absolute bottom-3 right-3">
          <span className="text-xs px-2 py-1 rounded-lg" style={{ fontFamily: mono, color: DIM, background: "rgba(13,11,8,0.8)", fontSize: "9px", letterSpacing: "0.08em" }}>
            LONDON · W1
          </span>
        </div>
      </div>

      {/* Selected location detail */}
      {activeLocation && (
        <GlassCard glow className="overflow-hidden">
          <div className="relative h-28">
            <img src={activeLocation.img} alt={activeLocation.name} className="w-full h-full object-cover" style={{ filter: "brightness(0.5) saturate(0.7)" }} />
            <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(13,11,8,0.9) 40%, transparent)" }} />
            <div className="absolute inset-0 flex flex-col justify-center px-5">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{
                    fontFamily: mono,
                    fontSize: "9px",
                    letterSpacing: "0.1em",
                    background: activeLocation.status === "Open" ? "rgba(74,180,74,0.2)" : "rgba(155,59,59,0.2)",
                    color: activeLocation.status === "Open" ? "#74c474" : "#c97070",
                    border: `1px solid ${activeLocation.status === "Open" ? "rgba(74,180,74,0.3)" : "rgba(155,59,59,0.3)"}`,
                  }}
                >
                  {activeLocation.status.toUpperCase()}
                </span>
                <span className="text-xs" style={{ fontFamily: mono, color: DIM, fontSize: "10px" }}>{activeLocation.closes}</span>
              </div>
              <p className="text-base" style={{ fontFamily: serif, color: "#f0e8d8" }}>{activeLocation.name}</p>
              <p className="text-xs mt-0.5" style={{ fontFamily: sans, fontWeight: 300, color: "rgba(240,232,216,0.5)" }}>{activeLocation.address}</p>
            </div>
          </div>
          <div className="p-4 flex flex-col gap-3">
            <div className="flex gap-4">
              {[
                { icon: Star, text: `${activeLocation.rating} (${activeLocation.reviews})` },
                { icon: Navigation, text: activeLocation.distance },
                { icon: Phone, text: "Call" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-1.5">
                  <Icon size={11} style={{ color: "rgba(201,169,110,0.6)" }} />
                  <span className="text-xs" style={{ fontFamily: mono, color: DIM, fontSize: "10px" }}>{text}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2 flex-wrap">
              {activeLocation.tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 rounded-full text-xs" style={{ fontFamily: mono, fontSize: "9px", color: GOLD, background: GOLD_LIGHT, border: "1px solid rgba(201,169,110,0.22)", letterSpacing: "0.08em" }}>
                  {tag.toUpperCase()}
                </span>
              ))}
            </div>
            <div className="h-px" style={{ background: "rgba(201,169,110,0.12)" }} />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs" style={{ fontFamily: mono, color: DIM, fontSize: "9px", letterSpacing: "0.08em" }}>HEAD CHEF</p>
                <p className="text-sm" style={{ fontFamily: serif, color: "#f0e8d8" }}>{activeLocation.chef}</p>
              </div>
              <button
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs transition-all duration-200 hover:opacity-90"
                style={{ background: GOLD, color: "#0d0b08", fontFamily: mono, letterSpacing: "0.08em", fontSize: "10px" }}
              >
                RESERVE <ChevronRight size={10} />
              </button>
            </div>
          </div>
        </GlassCard>
      )}

      {/* List */}
      <div className="flex flex-col gap-3">
        {LOCATIONS.map((loc) => (
          <button key={loc.id} className="w-full text-left" onClick={() => setSelected(loc.id)}>
            <GlassCard className="p-4" style={{ border: selected === loc.id ? "1px solid rgba(201,169,110,0.4)" : undefined }}>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: GOLD_LIGHT }}>
                  <MapPin size={13} style={{ color: GOLD }} strokeWidth={1.4} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm truncate" style={{ fontFamily: serif, color: "#f0e8d8" }}>{loc.name}</p>
                    <span className="flex-shrink-0 text-xs" style={{ fontFamily: mono, color: DIM, fontSize: "10px" }}>{loc.distance}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-xs" style={{ fontFamily: sans, fontWeight: 300, color: DIM, fontSize: "11px" }}>{loc.address.split(",")[0]}</span>
                  </div>
                </div>
                <ChevronRight size={14} style={{ color: "rgba(201,169,110,0.3)", flexShrink: 0 }} />
              </div>
            </GlassCard>
          </button>
        ))}
      </div>

      <div className="h-20" />
    </div>
  );
}
