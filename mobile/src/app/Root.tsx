import { Outlet, NavLink, useLocation } from "react-router";
import { Home, BookOpen, CalendarDays, Heart, User, Bell } from "lucide-react";
import { GlassCard } from "./components/GlassCard";
import { GOLD, GOLD_LIGHT, BG, mono, serif } from "./lib/theme";

const NAV_TABS = [
  { to: "/", icon: Home, label: "Home" },
  { to: "/menu", icon: BookOpen, label: "Menu" },
  { to: "/reserve", icon: CalendarDays, label: "Reserve" },
  { to: "/saved", icon: Heart, label: "Saved" },
  { to: "/profile", icon: User, label: "Profile" },
];

export default function Root() {
  const location = useLocation();

  const isActive = (to: string) =>
    to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);

  return (
    <div className="min-h-screen w-full relative" style={{ background: BG, fontFamily: "'DM Sans', sans-serif" }}>
      {/* Background halos */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(201,169,110,0.08) 0%, transparent 70%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(139,90,43,0.06) 0%, transparent 60%)",
        }}
      />

      {/* Top bar */}
      <div
        className="sticky top-0 z-40 px-5 py-4 flex items-center justify-between"
        style={{
          background: "rgba(13,11,8,0.75)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(201,169,110,0.1)",
        }}
      >
        <span
          className="text-base tracking-widest"
          style={{ fontFamily: serif, color: GOLD, letterSpacing: "0.2em", fontWeight: 400 }}
        >
          VELORA
        </span>
        <button
          className="relative flex items-center justify-center w-9 h-9 rounded-full"
          style={{ background: GOLD_LIGHT, border: "1px solid rgba(201,169,110,0.25)" }}
        >
          <Bell size={15} style={{ color: GOLD }} strokeWidth={1.4} />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full" style={{ background: GOLD }} />
        </button>
      </div>

      {/* Page content */}
      <div className="relative z-10 px-4 pt-5 pb-2 max-w-sm mx-auto">
        <Outlet />
      </div>

      {/* Bottom nav */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex justify-center pb-4 px-4">
        <GlassCard className="w-full max-w-sm px-2 py-2">
          <div className="flex items-center justify-around">
            {NAV_TABS.map(({ to, icon: Icon, label }) => {
              const active = isActive(to);
              return (
                <NavLink
                  key={to}
                  to={to}
                  className="flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all duration-200"
                  style={{ background: active ? GOLD_LIGHT : "transparent" }}
                >
                  <Icon
                    size={18}
                    style={{ color: active ? GOLD : "rgba(240,232,216,0.4)" }}
                    strokeWidth={active ? 1.8 : 1.4}
                  />
                  <span
                    style={{
                      fontFamily: mono,
                      fontSize: "9px",
                      letterSpacing: "0.08em",
                      color: active ? GOLD : "rgba(240,232,216,0.35)",
                    }}
                  >
                    {label.toUpperCase()}
                  </span>
                </NavLink>
              );
            })}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
