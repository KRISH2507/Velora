import { useState, useEffect } from 'react'
import StatusBadge from '../../components/StatusBadge'
import { ownerAPI } from '../../lib/api'

interface Review {
  id: string
  guestName: string
  date: string
  rating: number
  comment: string
  sentiment: string
  sentimentTheme: string
  reservationId?: string | null
  reservationDate?: string | null
}

function Stars({ rating, size = 14 }: { rating: number; size?: number }) {
  return (
    <span style={{ color: '#c9a84c', fontSize: size }}>
      {Array.from({ length: 5 }, (_, i) => i < Math.round(rating) ? '★' : '☆').join('')}
    </span>
  )
}

function SentimentBar({ label, count, total, color }: { label: string; count: number; total: number; color: string }) {
  const pct = Math.round((count / total) * 100)
  return (
    <div style={{ marginBottom: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
        <span style={{ fontSize: 11, color: '#8a7a6a', textTransform: 'capitalize' }}>{label}</span>
        <span style={{ fontSize: 11, color, fontFamily: 'JetBrains Mono, monospace' }}>{pct}%</span>
      </div>
      <div style={{ height: 4, background: '#1e1e1e', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: color, borderRadius: 2, transition: 'width 0.4s ease' }} />
      </div>
    </div>
  )
}

export default function Satisfaction() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [insight, setInsight] = useState('')
  const [stats, setStats] = useState<any>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([ownerAPI.getSatisfaction(), ownerAPI.getSatisfactionInsight()])
      .then(([satData, insightData]) => {
        if (satData.success && satData.data.reviews) {
          const reviewData = satData.data.reviews.map((r: any) => {
            // Determine sentiment from rating if not provided
            let sentiment = 'neutral'
            if (r.rating >= 4) sentiment = 'positive'
            else if (r.rating <= 2) sentiment = 'negative'
            
            return {
              id: r.id,
              guestName: r.guest,
              date: r.date,
              rating: r.rating,
              comment: r.text,
              sentiment: sentiment,
              sentimentTheme: r.category || 'General',
              reservationId: r.reservationId || null,
              reservationDate: r.reservationDate || null
            }
          })
          setReviews(reviewData)
          setStats(satData.data.stats || {})
        }
        if (insightData.success && insightData.data.summary) {
          setInsight(insightData.data.summary)
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div style={{ padding: 32, color: '#5a5048' }}>Loading...</div>

  const avgRating = stats.averageRating ? parseFloat(stats.averageRating) : 0
  const positive = reviews.filter(r => r.sentiment === 'positive').length
  const neutral = reviews.filter(r => r.sentiment === 'neutral').length
  const negative = reviews.filter(r => r.sentiment === 'negative').length
  const total = stats.totalReviews || reviews.length
  const repeatRate = stats.repeatGuestRate || 0
  const nps = stats.nps || 0

  // Group complaint themes dynamically
  const themeGroups: Record<string, number> = {}
  reviews.filter(r => r.sentiment === 'negative' || r.sentiment === 'neutral').forEach(r => {
    const theme = r.sentimentTheme || 'Other'
    themeGroups[theme] = (themeGroups[theme] || 0) + 1
  })
  const categories = Object.entries(themeGroups).map(([name, count]) => ({ name, count }))

  return (
    <div style={{ padding: 28, maxWidth: 1200 }}>
      {/* Top KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
        <div className="glass-card" style={{ padding: 20, borderColor: 'rgba(201,168,76,0.35)' }}>
          <div style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Average Rating</div>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 40, color: '#c9a84c', lineHeight: 1 }}>{avgRating.toFixed(1)}</div>
          <div style={{ marginTop: 6 }}><Stars rating={avgRating} size={16} /></div>
        </div>
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Total Reviews</div>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 40, color: '#f0ead8', lineHeight: 1 }}>{total}</div>
        </div>
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Repeat Guests %</div>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 40, color: '#f0ead8', lineHeight: 1 }}>{repeatRate}%</div>
        </div>
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Net Promoter Score</div>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 40, color: nps >= 0 ? '#7bc47e' : '#e07070', lineHeight: 1 }}>{nps >= 0 ? '+' : ''}{nps}</div>
        </div>
      </div>

      {/* AI insight card */}
      <div style={{ marginBottom: 28, padding: '20px 24px', background: 'rgba(201,168,76,0.07)', border: '1px solid rgba(201,168,76,0.28)', borderRadius: 4, borderLeft: '3px solid #c9a84c' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <span style={{ fontSize: 12, color: '#c9a84c', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>◆ Recommended Action</span>
          <span style={{ fontSize: 9, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', padding: '2px 6px', background: 'rgba(201,168,76,0.12)', borderRadius: 2 }}>AI · Gemini RAG</span>
        </div>
        <p style={{ margin: 0, fontSize: 13.5, color: '#c8b898', lineHeight: 1.65, fontStyle: 'italic', fontFamily: 'Playfair Display, serif' }}>
          {insight || 'Insight unavailable — unable to generate summary at this time.'}
        </p>
      </div>

      {/* Reviews + analysis */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}>
        {/* Reviews list */}
        <div className="glass-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(201,168,76,0.1)' }}>
            <span style={{ fontFamily: 'Playfair Display, serif', fontSize: 15, color: '#f0ead8' }}>Recent Feedback</span>
          </div>
          {reviews.map((r, i) => (
            <div key={r.id} style={{ padding: '18px 20px', borderBottom: i < reviews.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 8 }}>
                <div>
                  <div style={{ fontSize: 13, color: '#c0b090', fontWeight: 500 }}>{r.guestName}</div>
                  <div style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', marginTop: 2 }}>{r.date}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Stars rating={r.rating} />
                  <StatusBadge type="sentiment" value={r.sentiment} small />
                </div>
              </div>
              <p style={{ margin: 0, fontSize: 12.5, color: '#8a7a6a', lineHeight: 1.6, fontStyle: 'italic' }}>"{r.comment}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 6 }}>
                <div style={{ fontSize: 10, color: '#4a4038', fontFamily: 'JetBrains Mono, monospace' }}>Theme: {r.sentimentTheme}</div>
                {r.reservationId && r.reservationDate && (
                  <div style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', padding: '2px 6px', background: 'rgba(201,168,76,0.08)', borderRadius: 2 }}>
                    Reservation: {r.reservationDate}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Sentiment + categories */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="glass-card" style={{ padding: 20 }}>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 14, color: '#f0ead8', marginBottom: 16 }}>Sentiment Analysis</div>
            <SentimentBar label="Positive" count={positive} total={total} color="#7bc47e" />
            <SentimentBar label="Neutral" count={neutral} total={total} color="#c4b050" />
            <SentimentBar label="Negative" count={negative} total={total} color="#e07070" />
          </div>

          <div className="glass-card" style={{ padding: 20 }}>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 14, color: '#f0ead8', marginBottom: 16 }}>Complaint Categories</div>
            {categories.map(c => (
              <div key={c.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <span style={{ fontSize: 12, color: '#8a7a6a' }}>{c.name}</span>
                <span style={{ fontSize: 13, color: c.count > 0 ? '#e07070' : '#3a3028', fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>{c.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
