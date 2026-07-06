import { useState } from "react";
import { UtensilsCrossed, Leaf, Flame, Wine, ChevronRight } from "lucide-react";
import { GlassCard, GoldPill } from "../components/GlassCard";
import { GOLD, GOLD_LIGHT, mono, serif, sans, DIM } from "../lib/theme";

type Section = "tasting" | "carte" | "dessert" | "wines";

const TASTING = [
  { course: "I", name: "Oyster & Champagne Velouté", note: "Oscietra caviar · Lemon oil · Chervil" },
  { course: "II", name: "Foie Gras Terrine", note: "Brioche · Sauternes jelly · Hazelnut praline" },
  { course: "III", name: "Dover Sole en Papillote", note: "Samphire · Beurre noisette · Capers" },
  { course: "IV", name: "Wagyu A5 Striploin", note: "Truffle demi-glace · Pommes fondant · Watercress" },
  { course: "V", name: "Artisan Cheese Selection", note: "Seasonal · Raw honey · Walnut bread" },
  { course: "VI", name: "Dark Chocolate Délice", note: "Salted caramel · Gold leaf · Champagne espuma" },
];

const CARTE = [
  {
    section: "Starters",
    items: [
      { name: "Scallop Ceviche", desc: "Tiger's milk · Compressed cucumber · Dill oil", price: "£28", icon: Leaf },
      { name: "Roasted Bone Marrow", desc: "Sourdough · Parsley salad · Pickled shallots", price: "£22", icon: Flame },
      { name: "Burrata & Heritage Tomato", desc: "Aged balsamic · Basil oil · Focaccia crumb", price: "£19", icon: Leaf },
    ],
  },
  {
    section: "Mains",
    items: [
      { name: "Dry-Aged Duck Breast", desc: "Bigarade sauce · Celeriac purée · Hazelnuts", price: "£54", icon: Flame },
      { name: "Turbot Meunière", desc: "Brown butter · Capers · Lemon · Micro herbs", price: "£62", icon: Leaf },
      { name: "Lamb Rack Provençal", desc: "Tapenade crust · Ratatouille · Jus gras", price: "£58", icon: Flame },
      { name: "Mushroom Wellington", desc: "Duxelles · Truffle béchamel · Red wine jus", price: "£44", icon: Leaf },
    ],
  },
  {
    section: "Sides",
    items: [
      { name: "Truffle Pommes Purée", desc: "Périgord truffle · Cultured butter", price: "£12", icon: Leaf },
      { name: "Haricots Verts", desc: "Toasted almonds · Lemon zest · Sea salt", price: "£9", icon: Leaf },
      { name: "Seasonal Mushrooms", desc: "Garlic · Thyme · Sherry reduction", price: "£11", icon: Flame },
    ],
  },
];

const DESSERTS = [
  {
    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=300&h=180&fit=crop&auto=format",
    name: "Soufflé au Grand Marnier",
    desc: "Crème anglaise · Candied orange zest",
    price: "£18",
    note: "Please allow 18 minutes",
  },
  {
    img: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=300&h=180&fit=crop&auto=format",
    name: "Millefeuille Vanille",
    desc: "Madagascar vanilla cream · Caramelised puff · Gold leaf",
    price: "£16",
    note: "Signature",
  },
  {
    img: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=300&h=180&fit=crop&auto=format",
    name: "Dark Chocolate Délice",
    desc: "Salted caramel · Champagne espuma · Cocoa tuile",
    price: "£15",
    note: "Gluten-free",
  },
  {
    img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=300&h=180&fit=crop&auto=format",
    name: "Île Flottante",
    desc: "Praline · Caramel · Almond anglaise",
    price: "£14",
    note: "",
  },
  {
    img: "https://images.unsplash.com/photo-1542826438-bd32f43d626f?w=300&h=180&fit=crop&auto=format",
    name: "Tarte Tatin",
    desc: "Calvados · Crème fraîche · Fleur de sel",
    price: "£15",
    note: "Seasonal",
  },
];

const WINES = [
  {
    region: "Champagne & Sparkling",
    items: [
      { producer: "Krug, Grande Cuvée", vintage: "NV", region: "Champagne, FR", glass: "£38", bottle: "£195" },
      { producer: "Dom Pérignon", vintage: "2015", region: "Champagne, FR", glass: "—", bottle: "£320" },
      { producer: "Billecart-Salmon Blanc de Blancs", vintage: "2012", region: "Champagne, FR", glass: "£28", bottle: "£145" },
    ],
  },
  {
    region: "White Burgundy",
    items: [
      { producer: "Domaine Leflaive, Puligny-Montrachet", vintage: "2021", region: "Burgundy, FR", glass: "£42", bottle: "£210" },
      { producer: "Roulot, Meursault Les Tessons", vintage: "2020", region: "Burgundy, FR", glass: "—", bottle: "£285" },
      { producer: "Ramonet, Chassagne-Montrachet", vintage: "2021", region: "Burgundy, FR", glass: "£35", bottle: "£175" },
    ],
  },
  {
    region: "Red Burgundy & Rhône",
    items: [
      { producer: "Giacosa, Barolo Falletto", vintage: "2018", region: "Piedmont, IT", glass: "—", bottle: "£380" },
      { producer: "DRC, Nuits-Saint-Georges", vintage: "2019", region: "Burgundy, FR", glass: "—", bottle: "£580" },
      { producer: "Château Rayas, Châteauneuf", vintage: "2017", region: "Rhône, FR", glass: "—", bottle: "£420" },
    ],
  },
  {
    region: "Dessert & Fortified",
    items: [
      { producer: "Château d'Yquem", vintage: "2015", region: "Sauternes, FR", glass: "£45", bottle: "£380" },
      { producer: "Taylor Fladgate Vintage Port", vintage: "2011", region: "Douro, PT", glass: "£22", bottle: "£145" },
      { producer: "Trimbach, Gewürztraminer SGN", vintage: "2016", region: "Alsace, FR", glass: "£28", bottle: "£160" },
    ],
  },
];

function TastingTab() {
  return (
    <div className="flex flex-col gap-3">
      {TASTING.map((item) => (
        <GlassCard key={item.course} className="p-4">
          <div className="flex items-start gap-4">
            <span className="flex-shrink-0 text-xs pt-0.5" style={{ fontFamily: mono, color: "rgba(201,169,110,0.5)", width: 20 }}>{item.course}</span>
            <div className="flex-1">
              <p className="text-sm" style={{ fontFamily: serif, color: "#f0e8d8" }}>{item.name}</p>
              <p className="text-xs mt-0.5" style={{ fontFamily: sans, fontWeight: 300, color: "rgba(240,232,216,0.42)" }}>{item.note}</p>
            </div>
          </div>
        </GlassCard>
      ))}
      <GlassCard glow className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm" style={{ fontFamily: serif, color: "#f0e8d8" }}>6-Course Tasting Menu</p>
            <p className="text-xs mt-0.5" style={{ fontFamily: mono, color: "rgba(201,169,110,0.6)", fontSize: "10px" }}>WINE PAIRING AVAILABLE · +£85 PP</p>
          </div>
          <span className="text-xl" style={{ fontFamily: serif, color: GOLD }}>£195</span>
        </div>
      </GlassCard>
    </div>
  );
}

function CarteTab() {
  return (
    <div className="flex flex-col gap-6">
      {CARTE.map((group) => (
        <div key={group.section}>
          <p className="mb-3 text-xs tracking-widest" style={{ fontFamily: mono, color: "rgba(201,169,110,0.65)", letterSpacing: "0.13em" }}>
            {group.section.toUpperCase()}
          </p>
          <div className="flex flex-col gap-2">
            {group.items.map((item) => (
              <GlassCard key={item.name} className="p-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: GOLD_LIGHT }}>
                    <item.icon size={12} style={{ color: GOLD }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm" style={{ fontFamily: serif, color: "#f0e8d8" }}>{item.name}</p>
                      <span className="flex-shrink-0" style={{ fontFamily: mono, color: GOLD, fontSize: "13px" }}>{item.price}</span>
                    </div>
                    <p className="text-xs mt-0.5 leading-relaxed" style={{ fontFamily: sans, fontWeight: 300, color: DIM }}>{item.desc}</p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function DessertTab() {
  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs leading-relaxed" style={{ fontFamily: sans, fontWeight: 300, color: DIM }}>
        All desserts prepared à la minute by Pastry Chef Isabelle Renard.
      </p>
      {DESSERTS.map((d) => (
        <GlassCard key={d.name} className="overflow-hidden">
          <div className="relative h-32">
            <img src={d.img} alt={d.name} className="w-full h-full object-cover" style={{ filter: "brightness(0.6) saturate(0.85)" }} />
            <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, rgba(13,11,8,0.85) 40%, transparent)" }} />
            <div className="absolute inset-0 flex flex-col justify-center px-5">
              {d.note && (
                <span className="mb-1 text-xs" style={{ fontFamily: mono, color: "rgba(201,169,110,0.7)", fontSize: "9px", letterSpacing: "0.12em" }}>
                  {d.note.toUpperCase()}
                </span>
              )}
              <p className="text-base" style={{ fontFamily: serif, color: "#f0e8d8" }}>{d.name}</p>
              <p className="text-xs mt-0.5" style={{ fontFamily: sans, fontWeight: 300, color: "rgba(240,232,216,0.5)" }}>{d.desc}</p>
              <p className="mt-2" style={{ fontFamily: mono, color: GOLD, fontSize: "13px" }}>{d.price}</p>
            </div>
          </div>
        </GlassCard>
      ))}
      <GlassCard className="p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm" style={{ fontFamily: serif, color: "#f0e8d8" }}>Cheese Trolley</p>
            <p className="text-xs mt-0.5" style={{ fontFamily: sans, fontWeight: 300, color: DIM }}>Selection of 5 · Accompaniments</p>
          </div>
          <span style={{ fontFamily: mono, color: GOLD, fontSize: "13px" }}>£22</span>
        </div>
      </GlassCard>
    </div>
  );
}

function WinesTab() {
  const [expanded, setExpanded] = useState<string | null>("Champagne & Sparkling");
  return (
    <div className="flex flex-col gap-3">
      <p className="text-xs leading-relaxed" style={{ fontFamily: sans, fontWeight: 300, color: DIM }}>
        Curated by Head Sommelier Marcus Fontaine. Over 600 bins available. Corkage £45.
      </p>
      {WINES.map((group) => {
        const open = expanded === group.region;
        return (
          <GlassCard key={group.region} className="overflow-hidden">
            <button
              className="w-full flex items-center justify-between p-4"
              onClick={() => setExpanded(open ? null : group.region)}
            >
              <div className="flex items-center gap-3">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: GOLD_LIGHT }}>
                  <Wine size={12} style={{ color: GOLD }} />
                </div>
                <span className="text-sm text-left" style={{ fontFamily: serif, color: "#f0e8d8" }}>{group.region}</span>
              </div>
              <ChevronRight size={14} style={{ color: "rgba(201,169,110,0.5)", transform: open ? "rotate(90deg)" : "none", transition: "transform 0.2s" }} />
            </button>
            {open && (
              <div className="px-4 pb-4 flex flex-col gap-3">
                <div className="h-px" style={{ background: "rgba(201,169,110,0.12)" }} />
                {/* Header */}
                <div className="flex text-xs" style={{ fontFamily: mono, color: "rgba(201,169,110,0.45)", fontSize: "9px", letterSpacing: "0.1em" }}>
                  <span className="flex-1">WINE</span>
                  <span className="w-12 text-right">GLASS</span>
                  <span className="w-14 text-right">BOTTLE</span>
                </div>
                {group.items.map((wine) => (
                  <div key={wine.producer} className="flex items-start gap-1">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs leading-snug" style={{ fontFamily: serif, color: "#f0e8d8" }}>{wine.producer}</p>
                      <p style={{ fontFamily: mono, color: "rgba(201,169,110,0.5)", fontSize: "9px", letterSpacing: "0.06em" }}>{wine.vintage} · {wine.region}</p>
                    </div>
                    <span className="w-12 text-right text-xs flex-shrink-0" style={{ fontFamily: mono, color: DIM, fontSize: "11px" }}>{wine.glass}</span>
                    <span className="w-14 text-right text-xs flex-shrink-0" style={{ fontFamily: mono, color: GOLD, fontSize: "11px" }}>{wine.bottle}</span>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>
        );
      })}
    </div>
  );
}

const SECTION_TABS: { id: Section; label: string }[] = [
  { id: "tasting", label: "Tasting" },
  { id: "carte", label: "À la Carte" },
  { id: "dessert", label: "Dessert" },
  { id: "wines", label: "Wines" },
];

export default function MenuPage() {
  const [active, setActive] = useState<Section>("tasting");

  return (
    <div className="flex flex-col gap-5">
      <div>
        <GoldPill><UtensilsCrossed size={9} />Menu</GoldPill>
        <h2 className="mt-2 text-2xl" style={{ fontFamily: serif, color: "#f0e8d8", fontWeight: 400 }}>Summer 2025</h2>
        <p className="mt-1 text-xs leading-relaxed" style={{ fontFamily: sans, fontWeight: 300, color: DIM }}>
          By Chef Aurélien Voss. All ingredients sourced within 40 miles of London.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {SECTION_TABS.map(({ id, label }) => (
          <button
            key={id}
            onClick={() => setActive(id)}
            className="flex-shrink-0 px-4 py-2 rounded-full text-xs transition-all duration-200"
            style={{
              fontFamily: mono,
              letterSpacing: "0.08em",
              background: active === id ? GOLD : GOLD_LIGHT,
              color: active === id ? "#0d0b08" : GOLD,
              border: `1px solid rgba(201,169,110,${active === id ? "0" : "0.25"})`,
            }}
          >
            {label.toUpperCase()}
          </button>
        ))}
      </div>

      {active === "tasting" && <TastingTab />}
      {active === "carte" && <CarteTab />}
      {active === "dessert" && <DessertTab />}
      {active === "wines" && <WinesTab />}

      <div className="h-20" />
    </div>
  );
}
