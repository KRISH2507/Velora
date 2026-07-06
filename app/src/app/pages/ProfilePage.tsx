import { useState } from "react";
import {
  User, Star, CalendarDays, Heart, ChevronRight,
  Settings, LogOut, Shield, Bell, CreditCard, Award
} from "lucide-react";
import { GlassCard, GoldPill } from "../components/GlassCard";
import { GOLD, GOLD_LIGHT, mono, serif, sans, DIM } from "../lib/theme";

const HISTORY = [
  { date: "21 Jun 2025", menu: "Tasting Menu", guests: 2, table: "Garden Room", rating: 5 },
  { date: "14 Apr 2025", menu: "À la Carte", guests: 4, table: "The Bar", rating: 5 },
  { date: "2 Feb 2025", menu: "Valentine's Menu", guests: 2, table: "Chef's Table", rating: 5 },
  { date: "30 Dec 2024", menu: "New Year's Eve", guests: 6, table: "Salon Privé", rating: 4 },
];

const PREFS = [
  { label: "Dietary", value: "No restrictions" },
  { label: "Allergies", value: "None declared" },
  { label: "Seating", value: "Quiet corner preferred" },
  { label: "Occasion", value: "Anniversary noted" },
];

export default function ProfilePage() {
  const [tab, setTab] = useState<"history" | "prefs" | "settings">("history");

  return (
    <div className="flex flex-col gap-5">
      {/* Avatar + name */}
      <GlassCard glow className="p-6">
        <div className="flex items-center gap-4">
          <div
            className="relative flex-shrink-0 rounded-full flex items-center justify-center"
            style={{ width: 64, height: 64, background: GOLD_LIGHT, border: `1.5px solid rgba(201,169,110,0.4)` }}
          >
            <User size={28} style={{ color: GOLD }} strokeWidth={1.2} />
            <div
              className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full flex items-center justify-center"
              style={{ background: GOLD, border: "2px solid #0d0b08" }}
            >
              <Award size={10} style={{ color: "#0d0b08" }} />
            </div>
          </div>
          <div>
            <h2 className="text-xl" style={{ fontFamily: serif, color: "#f0e8d8", fontWeight: 400 }}>Eleanor Ashworth</h2>
            <p className="text-xs mt-0.5" style={{ fontFamily: mono, color: "rgba(201,169,110,0.65)", fontSize: "10px", letterSpacing: "0.1em" }}>
              VELORA MEMBER · GOLD TIER
            </p>
          </div>
        </div>
        {/* Loyalty bar */}
        <div className="mt-5">
          <div className="flex justify-between mb-1.5">
            <span className="text-xs" style={{ fontFamily: mono, color: DIM, fontSize: "10px", letterSpacing: "0.08em" }}>LOYALTY POINTS</span>
            <span className="text-xs" style={{ fontFamily: mono, color: GOLD, fontSize: "10px" }}>2,840 / 5,000</span>
          </div>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,248,230,0.08)" }}>
            <div className="h-full rounded-full" style={{ width: "56.8%", background: `linear-gradient(90deg, #c9a96e, #e8c98a)` }} />
          </div>
          <p className="text-xs mt-1" style={{ fontFamily: sans, fontWeight: 300, color: DIM, fontSize: "10px" }}>
            2,160 points until Platinum status
          </p>
        </div>
      </GlassCard>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Visits", value: "14" },
          { label: "Reviews", value: "9" },
          { label: "Saved", value: "6" },
        ].map(({ label, value }) => (
          <GlassCard key={label} className="p-3 text-center">
            <p className="text-2xl" style={{ fontFamily: serif, color: "#f0e8d8", fontWeight: 400 }}>{value}</p>
            <p className="text-xs mt-0.5" style={{ fontFamily: mono, color: DIM, fontSize: "9px", letterSpacing: "0.1em" }}>{label.toUpperCase()}</p>
          </GlassCard>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-2">
        {(["history", "prefs", "settings"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="flex-1 py-2 rounded-full text-xs transition-all duration-200"
            style={{
              fontFamily: mono,
              letterSpacing: "0.08em",
              background: tab === t ? GOLD : GOLD_LIGHT,
              color: tab === t ? "#0d0b08" : GOLD,
              border: `1px solid rgba(201,169,110,${tab === t ? "0" : "0.22"})`,
              fontSize: "10px",
            }}
          >
            {t === "history" ? "HISTORY" : t === "prefs" ? "PREFS" : "SETTINGS"}
          </button>
        ))}
      </div>

      {/* History */}
      {tab === "history" && (
        <div className="flex flex-col gap-3">
          {HISTORY.map((r) => (
            <GlassCard key={r.date} className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <CalendarDays size={11} style={{ color: "rgba(201,169,110,0.55)" }} />
                    <span className="text-xs" style={{ fontFamily: mono, color: DIM, fontSize: "10px" }}>{r.date}</span>
                  </div>
                  <p className="text-sm" style={{ fontFamily: serif, color: "#f0e8d8" }}>{r.menu}</p>
                  <p className="text-xs mt-0.5" style={{ fontFamily: mono, color: DIM, fontSize: "10px" }}>
                    {r.table} · {r.guests} guests
                  </p>
                </div>
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} size={10} fill={GOLD} style={{ color: GOLD }} />
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}

      {/* Preferences */}
      {tab === "prefs" && (
        <div className="flex flex-col gap-3">
          <GlassCard className="p-4">
            <p className="text-xs mb-3" style={{ fontFamily: mono, color: "rgba(201,169,110,0.7)", letterSpacing: "0.1em" }}>DINING PREFERENCES</p>
            <div className="flex flex-col gap-4">
              {PREFS.map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between">
                  <div>
                    <p className="text-xs" style={{ fontFamily: mono, color: DIM, fontSize: "10px", letterSpacing: "0.08em" }}>{label.toUpperCase()}</p>
                    <p className="text-sm mt-0.5" style={{ fontFamily: serif, color: "#f0e8d8" }}>{value}</p>
                  </div>
                  <ChevronRight size={14} style={{ color: "rgba(201,169,110,0.4)" }} />
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard className="p-4">
            <p className="text-xs mb-3" style={{ fontFamily: mono, color: "rgba(201,169,110,0.7)", letterSpacing: "0.1em" }}>SPECIAL OCCASIONS</p>
            <div className="flex flex-col gap-3">
              {[{ label: "Birthday", value: "12 March" }, { label: "Anniversary", value: "8 September" }].map(({ label, value }) => (
                <div key={label} className="flex items-center justify-between">
                  <div>
                    <p className="text-xs" style={{ fontFamily: mono, color: DIM, fontSize: "10px" }}>{label.toUpperCase()}</p>
                    <p className="text-sm mt-0.5" style={{ fontFamily: serif, color: "#f0e8d8" }}>{value}</p>
                  </div>
                  <Heart size={14} style={{ color: "rgba(201,169,110,0.4)" }} />
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}

      {/* Settings */}
      {tab === "settings" && (
        <div className="flex flex-col gap-3">
          {[
            { icon: Bell, label: "Notifications", sub: "Reservation reminders on" },
            { icon: CreditCard, label: "Payment Methods", sub: "Visa ···· 4821" },
            { icon: Shield, label: "Privacy & Data", sub: "Manage your data" },
            { icon: Settings, label: "Preferences", sub: "Language, region" },
          ].map(({ icon: Icon, label, sub }) => (
            <GlassCard key={label} className="p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: GOLD_LIGHT }}>
                  <Icon size={14} style={{ color: GOLD }} strokeWidth={1.4} />
                </div>
                <div className="flex-1">
                  <p className="text-sm" style={{ fontFamily: serif, color: "#f0e8d8" }}>{label}</p>
                  <p className="text-xs mt-0.5" style={{ fontFamily: sans, fontWeight: 300, color: DIM }}>{sub}</p>
                </div>
                <ChevronRight size={14} style={{ color: "rgba(201,169,110,0.4)" }} />
              </div>
            </GlassCard>
          ))}
          <button className="flex items-center gap-3 p-4 rounded-2xl mt-1 w-full" style={{ background: "rgba(155,59,59,0.1)", border: "1px solid rgba(155,59,59,0.25)" }}>
            <LogOut size={14} style={{ color: "#c97070" }} strokeWidth={1.4} />
            <span className="text-sm" style={{ fontFamily: serif, color: "#c97070" }}>Sign out</span>
          </button>
        </div>
      )}

      <div className="h-20" />
    </div>
  );
}
