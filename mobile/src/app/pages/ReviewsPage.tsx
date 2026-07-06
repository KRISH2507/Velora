import { useState } from "react";
import { Star, ThumbsUp, MessageSquare, ChevronDown } from "lucide-react";
import { GlassCard, GoldPill } from "../components/GlassCard";
import { GOLD, GOLD_LIGHT, mono, serif, sans, DIM } from "../lib/theme";

const REVIEWS = [
  {
    id: 1,
    author: "James H.",
    avatar: "JH",
    rating: 5,
    date: "28 Jun 2025",
    title: "Transcendent in every sense",
    body: "From the amuse-bouche to the mignardises, not a single moment felt considered. The wagyu course alone was worth the journey — the truffle demi-glace was impossibly refined. Marcus's wine pairing was extraordinary. We will return for every anniversary henceforth.",
    dish: "Tasting Menu",
    location: "Mayfair",
    helpful: 24,
    verified: true,
  },
  {
    id: 2,
    author: "Camille D.",
    avatar: "CD",
    rating: 5,
    date: "19 Jun 2025",
    title: "The Garden Room is a world of its own",
    body: "Velora has perfected the art of quiet luxury. The space breathes — there's no other way to describe it. Chef Voss's soufflé timing was flawless and the service had this wonderful quality of anticipating without intruding. The cheese trolley was a revelation.",
    dish: "À la Carte",
    location: "Mayfair",
    helpful: 19,
    verified: true,
  },
  {
    id: 3,
    author: "Oliver T.",
    avatar: "OT",
    rating: 5,
    date: "12 Jun 2025",
    title: "Two stars, earned twice over",
    body: "I have dined at many Michelin restaurants across Europe and Velora stands comfortably among the finest. The cured sea bass was ethereal. What I appreciated most was the pacing — unhurried, intuitive, calibrated to our mood. Sommelier Marcus is a genuine artist.",
    dish: "Tasting Menu",
    location: "Knightsbridge",
    helpful: 31,
    verified: true,
  },
  {
    id: 4,
    author: "Sophia R.",
    avatar: "SR",
    rating: 4,
    date: "4 Jun 2025",
    title: "Near perfection — minor slip on timing",
    body: "The food is extraordinary — the millefeuille was the best dessert I have eaten this year. Service was warm and knowledgeable. My only note is that the third course arrived slightly rushed on a quiet Tuesday. That aside, we left genuinely moved by the experience.",
    dish: "Tasting Menu",
    location: "City",
    helpful: 12,
    verified: true,
  },
  {
    id: 5,
    author: "Benedict W.",
    avatar: "BW",
    rating: 5,
    date: "28 May 2025",
    title: "Impeccable from start to finish",
    body: "We celebrated a promotion dinner for six. Velora accommodated us in the Salon Privé and the private dining experience exceeded every expectation. The dry-aged duck was a triumph. Isabelle's dessert trolley caused a genuine moment of silence at our table.",
    dish: "Private Dining",
    location: "Mayfair",
    helpful: 18,
    verified: true,
  },
];

const SUMMARY = {
  overall: 4.9,
  total: 312,
  breakdown: [
    { label: "Food", score: 4.9 },
    { label: "Service", score: 4.9 },
    { label: "Ambience", score: 4.8 },
    { label: "Value", score: 4.5 },
  ],
  distribution: [
    { stars: 5, pct: 87 },
    { stars: 4, pct: 10 },
    { stars: 3, pct: 2 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 0 },
  ],
};

function StarRow({ rating, size = 12 }: { rating: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          fill={i < rating ? GOLD : "transparent"}
          style={{ color: i < rating ? GOLD : "rgba(201,169,110,0.25)" }}
        />
      ))}
    </div>
  );
}

export default function ReviewsPage() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [helpfulClicked, setHelpfulClicked] = useState<Set<number>>(new Set());
  const [filter, setFilter] = useState<"all" | "5" | "4" | "3">("all");

  const filtered = REVIEWS.filter((r) => filter === "all" || r.rating === parseInt(filter));

  return (
    <div className="flex flex-col gap-5">
      <div>
        <GoldPill><Star size={9} fill={GOLD} />Reviews</GoldPill>
        <h2 className="mt-2 text-2xl" style={{ fontFamily: serif, color: "#f0e8d8", fontWeight: 400 }}>What guests say</h2>
      </div>

      {/* Summary card */}
      <GlassCard glow className="p-5">
        <div className="flex items-start gap-5">
          <div className="text-center flex-shrink-0">
            <p className="text-5xl leading-none" style={{ fontFamily: serif, color: "#f0e8d8", fontWeight: 400 }}>{SUMMARY.overall}</p>
            <StarRow rating={5} size={11} />
            <p className="text-xs mt-1" style={{ fontFamily: mono, color: DIM, fontSize: "10px" }}>{SUMMARY.total} reviews</p>
          </div>
          <div className="flex-1 flex flex-col gap-1.5">
            {SUMMARY.distribution.map(({ stars, pct }) => (
              <div key={stars} className="flex items-center gap-2">
                <span className="w-2 text-xs text-right flex-shrink-0" style={{ fontFamily: mono, color: DIM, fontSize: "9px" }}>{stars}</span>
                <div className="flex-1 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,248,230,0.08)" }}>
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, background: `linear-gradient(90deg, #c9a96e, #e8c98a)` }} />
                </div>
                <span className="w-6 text-xs" style={{ fontFamily: mono, color: DIM, fontSize: "9px" }}>{pct}%</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 h-px" style={{ background: "rgba(201,169,110,0.12)" }} />
        <div className="grid grid-cols-4 gap-2 mt-4">
          {SUMMARY.breakdown.map(({ label, score }) => (
            <div key={label} className="text-center">
              <p className="text-base" style={{ fontFamily: serif, color: "#f0e8d8" }}>{score}</p>
              <p className="text-xs" style={{ fontFamily: mono, color: DIM, fontSize: "9px", letterSpacing: "0.06em" }}>{label.toUpperCase()}</p>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Filter pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
        {(["all", "5", "4", "3"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="flex-shrink-0 px-4 py-2 rounded-full text-xs transition-all duration-200"
            style={{
              fontFamily: mono,
              letterSpacing: "0.08em",
              background: filter === f ? GOLD : GOLD_LIGHT,
              color: filter === f ? "#0d0b08" : GOLD,
              border: `1px solid rgba(201,169,110,${filter === f ? "0" : "0.25"})`,
            }}
          >
            {f === "all" ? "ALL" : `${f} ★`}
          </button>
        ))}
      </div>

      {/* Review cards */}
      <div className="flex flex-col gap-3">
        {filtered.map((review) => {
          const isExpanded = expanded === review.id;
          const bodyPreview = review.body.length > 140 && !isExpanded
            ? review.body.slice(0, 140) + "…"
            : review.body;

          return (
            <GlassCard key={review.id} className="p-5">
              {/* Header */}
              <div className="flex items-start gap-3 mb-3">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium"
                  style={{ background: GOLD_LIGHT, border: "1px solid rgba(201,169,110,0.3)", color: GOLD, fontFamily: mono, fontSize: "11px" }}
                >
                  {review.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm" style={{ fontFamily: serif, color: "#f0e8d8" }}>{review.author}</p>
                    <span className="text-xs flex-shrink-0" style={{ fontFamily: mono, color: DIM, fontSize: "9px" }}>{review.date}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <StarRow rating={review.rating} size={10} />
                    {review.verified && (
                      <span className="text-xs" style={{ fontFamily: mono, color: "rgba(74,180,74,0.7)", fontSize: "8px", letterSpacing: "0.08em" }}>✓ VERIFIED</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex gap-2 mb-3">
                {[review.dish, review.location].map((tag) => (
                  <span key={tag} className="px-2.5 py-0.5 rounded-full text-xs" style={{ fontFamily: mono, fontSize: "9px", color: "rgba(201,169,110,0.65)", background: "rgba(201,169,110,0.08)", border: "1px solid rgba(201,169,110,0.15)", letterSpacing: "0.06em" }}>
                    {tag.toUpperCase()}
                  </span>
                ))}
              </div>

              {/* Body */}
              <p className="text-sm font-medium mb-2" style={{ fontFamily: serif, color: "#f0e8d8" }}>{review.title}</p>
              <p className="text-xs leading-relaxed" style={{ fontFamily: sans, fontWeight: 300, color: DIM, lineHeight: 1.7 }}>{bodyPreview}</p>

              {review.body.length > 140 && (
                <button
                  className="flex items-center gap-1 mt-2 text-xs"
                  onClick={() => setExpanded(isExpanded ? null : review.id)}
                  style={{ fontFamily: mono, color: "rgba(201,169,110,0.6)", fontSize: "10px", letterSpacing: "0.08em" }}
                >
                  {isExpanded ? "SHOW LESS" : "READ MORE"}
                  <ChevronDown size={10} style={{ transform: isExpanded ? "rotate(180deg)" : "none", transition: "transform 0.2s" }} />
                </button>
              )}

              {/* Footer */}
              <div className="mt-3 pt-3 flex items-center gap-4" style={{ borderTop: "1px solid rgba(201,169,110,0.1)" }}>
                <button
                  className="flex items-center gap-1.5 text-xs transition-opacity hover:opacity-80"
                  onClick={() =>
                    setHelpfulClicked((prev) => {
                      const next = new Set(prev);
                      next.has(review.id) ? next.delete(review.id) : next.add(review.id);
                      return next;
                    })
                  }
                  style={{ fontFamily: mono, fontSize: "10px", color: helpfulClicked.has(review.id) ? GOLD : DIM, letterSpacing: "0.06em" }}
                >
                  <ThumbsUp size={11} fill={helpfulClicked.has(review.id) ? GOLD : "transparent"} />
                  HELPFUL · {review.helpful + (helpfulClicked.has(review.id) ? 1 : 0)}
                </button>
                <button className="flex items-center gap-1.5 text-xs" style={{ fontFamily: mono, fontSize: "10px", color: DIM, letterSpacing: "0.06em" }}>
                  <MessageSquare size={11} />
                  REPLY
                </button>
              </div>
            </GlassCard>
          );
        })}
      </div>

      {/* Write a review CTA */}
      <GlassCard className="p-5 text-center">
        <p className="text-base mb-1" style={{ fontFamily: serif, color: "#f0e8d8", fontStyle: "italic" }}>
          Dined with us recently?
        </p>
        <p className="text-xs mb-4" style={{ fontFamily: sans, fontWeight: 300, color: DIM }}>
          Share your experience and help us refine every detail.
        </p>
        <button
          className="px-6 py-3 rounded-xl w-full transition-all duration-200 hover:opacity-90"
          style={{ background: "linear-gradient(135deg, #c9a96e, #b8924f)", color: "#0d0b08", fontFamily: mono, letterSpacing: "0.1em", fontSize: "12px" }}
        >
          WRITE A REVIEW
        </button>
      </GlassCard>

      <div className="h-20" />
    </div>
  );
}
