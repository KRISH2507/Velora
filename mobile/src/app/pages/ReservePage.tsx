import { useState } from "react";
import { CalendarDays } from "lucide-react";
import { GlassCard, GoldPill } from "../components/GlassCard";
import { GOLD, GOLD_LIGHT, mono, serif } from "../lib/theme";

export default function ReservePage() {
  const [guests, setGuests] = useState(2);
  const [selectedTime, setSelectedTime] = useState("20:30");
  const [selectedDate, setSelectedDate] = useState(12);
  const times = ["18:00", "19:00", "19:30", "20:00", "20:30", "21:00", "21:30"];
  const dates = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(2025, 6, 10 + i);
    return { day: d.toLocaleDateString("en-GB", { weekday: "short" }), date: d.getDate() };
  });

  return (
    <div className="flex flex-col gap-5">
      <div>
        <GoldPill><CalendarDays size={9} />Reserve</GoldPill>
        <h2 className="mt-2 text-2xl" style={{ fontFamily: serif, color: "#f0e8d8", fontWeight: 400 }}>Secure your table</h2>
      </div>

      <GlassCard className="p-4">
        <p className="text-xs mb-3" style={{ fontFamily: mono, color: "rgba(201,169,110,0.7)", letterSpacing: "0.1em" }}>SELECT DATE · JULY 2025</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {dates.map(({ day, date }) => (
            <button
              key={date}
              onClick={() => setSelectedDate(date)}
              className="flex-shrink-0 flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all duration-200"
              style={{ background: selectedDate === date ? GOLD : "rgba(255,248,230,0.05)", border: `1px solid ${selectedDate === date ? "transparent" : "rgba(201,169,110,0.15)"}`, minWidth: 48 }}
            >
              <span style={{ fontFamily: mono, fontSize: "9px", color: selectedDate === date ? "#0d0b08" : "rgba(240,232,216,0.4)", letterSpacing: "0.08em" }}>{day.toUpperCase()}</span>
              <span className="text-sm font-medium" style={{ color: selectedDate === date ? "#0d0b08" : "#f0e8d8" }}>{date}</span>
            </button>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="p-4">
        <p className="text-xs mb-3" style={{ fontFamily: mono, color: "rgba(201,169,110,0.7)", letterSpacing: "0.1em" }}>GUESTS</p>
        <div className="flex items-center gap-2 flex-wrap">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <button
              key={n}
              onClick={() => setGuests(n)}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
              style={{ background: guests === n ? GOLD : "rgba(255,248,230,0.05)", border: `1px solid ${guests === n ? "transparent" : "rgba(201,169,110,0.15)"}`, color: guests === n ? "#0d0b08" : "rgba(240,232,216,0.55)", fontFamily: mono, fontSize: "13px" }}
            >
              {n}
            </button>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="p-4">
        <p className="text-xs mb-3" style={{ fontFamily: mono, color: "rgba(201,169,110,0.7)", letterSpacing: "0.1em" }}>TIME</p>
        <div className="flex flex-wrap gap-2">
          {times.map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTime(t)}
              className="px-4 py-2 rounded-full transition-all duration-200"
              style={{ background: selectedTime === t ? GOLD : "rgba(255,248,230,0.05)", border: `1px solid ${selectedTime === t ? "transparent" : "rgba(201,169,110,0.15)"}`, color: selectedTime === t ? "#0d0b08" : "rgba(240,232,216,0.55)", fontFamily: mono, fontSize: "12px", letterSpacing: "0.05em" }}
            >
              {t}
            </button>
          ))}
        </div>
      </GlassCard>

      <button
        className="w-full py-4 rounded-2xl transition-all duration-300 hover:opacity-90 active:scale-[0.98]"
        style={{ background: "linear-gradient(135deg, #c9a96e, #b8924f)", color: "#0d0b08", fontFamily: mono, letterSpacing: "0.12em", fontSize: "13px", boxShadow: "0 8px 32px rgba(201,169,110,0.25)" }}
      >
        CONFIRM RESERVATION · {guests} GUEST{guests > 1 ? "S" : ""}
      </button>

      <div className="h-20" />
    </div>
  );
}
