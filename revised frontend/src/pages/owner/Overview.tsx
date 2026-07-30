import { useState, useEffect } from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { reservationsAPI, tablesAPI } from '../../lib/api'

export default function OwnerOverview() {
  const [reservations, setReservations] = useState<any[]>([])
  const [tables, setTables] = useState<any[]>([])
  const [revenue, setRevenue] = useState({ today: 18940, projected: 22400 })
  const [revenueTrendData, setRevenueTrendData] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([reservationsAPI.getAll(), tablesAPI.getAll()])
      .then(([resData, tableData]) => {
        if (resData.success) setReservations(resData.data.filter((r: any) => r.status !== 'CANCELLED'))
        if (tableData.success) setTables(tableData.data)
        
        // Mock revenue trend - replace when backend ready
        setRevenueTrendData([
          { date: 'Mon', revenue: 12400 }, { date: 'Tue', revenue: 9800 }, { date: 'Wed', revenue: 14600 },
          { date: 'Thu', revenue: 16200 }, { date: 'Fri', revenue: 21800 }, { date: 'Sat', revenue: 24500 }, { date: 'Sun', revenue: 18900 }
        ])
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div style={{ padding: 32, color: '#5a5048' }}>Loading...</div>

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: '#141414', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 2, padding: '7px 12px' }}>
        <div style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace' }}>{label}</div>
        <div style={{ fontSize: 18, color: '#c9a84c', fontFamily: 'Playfair Display, serif' }}>£{payload[0].value.toLocaleString()}</div>
      </div>
    )
  }
  return null
}

const feedIcons: Record<string, string> = { reservation: '◻', review: '◆', service: '◉' }
const feedColors: Record<string, string> = { reservation: '#7eb3f0', review: '#c9a84c', service: '#7bc47e' }

const briefingFeed = [
  { type: 'reservation', time: '18:42', text: 'VIP table 14: confirmed for Lord Ashton' },
  { type: 'review', time: '17:30', text: 'New 5-star review on Yelp: "Unforgettable"' },
  { type: 'service', time: '16:15', text: 'Staff briefing completed for tonight' },
]

  const vipCount = reservations.filter(r => r.vip && (r.status === 'CONFIRMED' || r.status === 'PENDING')).length
  const occupied = tables.filter(t => t.status === 'Dining' || t.status === 'Seated').length
  const occupancyPct = tables.length > 0 ? Math.round((occupied / tables.length) * 100) : 0

  return (
    <div style={{ padding: '32px 28px', display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 1200 }}>
      {/* Heading */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 500, color: '#f0ead8', margin: 0, lineHeight: 1.1 }}>
            Executive Overview
          </h2>
          <div style={{ fontSize: 12, color: '#4a4038', fontFamily: 'Inter, sans-serif', marginTop: 7 }}>
            Wednesday, 30 July 2026
          </div>
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '6px 12px', background: 'rgba(30,70,30,0.35)', border: '1px solid rgba(80,160,80,0.2)', borderRadius: 2, marginTop: 4 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4a9e4d', display: 'inline-block' }} />
          <span style={{ fontSize: 10, color: '#5a9a5a', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Operations Normal</span>
        </div>
      </div>

      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {[
          { label: "Today's Revenue", value: '£18,940', sub: 'Projected close: £22,400', ghost: 'dollar' },
          { label: 'Avg Spend / Head', value: '£127', sub: '+£14 vs. last Wednesday', ghost: 'person' },
          { label: 'VIP Retention %', value: '84%', sub: `${vipCount} VIP reservations tonight`, ghost: 'vip' },
          { label: 'Floor Occupancy', value: `${occupancyPct}%`, sub: `${occupied} of ${tables.length} tables active`, ghost: 'tables' },
        ].map(({ label, value, sub, ghost }) => (
          <div key={label} style={{ background: '#141414', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 2, padding: '20px 20px 18px', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', bottom: -8, right: -4, color: '#fff', opacity: 0.04 }}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.6">
                {ghost === 'dollar' && <><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>}
                {ghost === 'person' && <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>}
                {ghost === 'vip' && <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />}
                {ghost === 'tables' && <><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></>}
              </svg>
            </div>
            <div style={{ fontSize: 9.5, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#4a4038', marginBottom: 6 }}>{label}</div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, color: '#f0ead8', lineHeight: 1 }}>{value}</div>
            <div style={{ fontSize: 11, color: '#4a9e4d', marginTop: 6 }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Revenue chart + briefing */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 16 }}>
        <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 2, padding: '20px 20px 12px' }}>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, color: '#f0ead8', marginBottom: 4 }}>Revenue Trajectory</div>
          <div style={{ fontSize: 10, color: '#3a3028', fontFamily: 'JetBrains Mono, monospace', marginBottom: 18 }}>This week — daily revenue</div>
          <ResponsiveContainer width="100%" height={185}>
            <AreaChart data={revenueTrendData} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
              <defs>
                <linearGradient id="revOGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c9a84c" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#c9a84c" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="date" tick={{ fill: '#3a3028', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#3a3028', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' }} axisLine={false} tickLine={false} tickFormatter={v => `£${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(201,168,76,0.1)', strokeWidth: 1 }} />
              <Area type="monotone" dataKey="revenue" stroke="#c9a84c" strokeWidth={1.5} fill="url(#revOGrad)" dot={false} activeDot={{ r: 3, fill: '#c9a84c', stroke: '#0a0a0a', strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 2, padding: '18px 18px', overflowY: 'auto', maxHeight: 300 }}>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 15, color: '#f0ead8', marginBottom: 14 }}>Briefing Feed</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {briefingFeed.map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, paddingBottom: 11, borderBottom: i < briefingFeed.length - 1 ? '1px solid rgba(255,255,255,0.03)' : 'none', paddingTop: i > 0 ? 11 : 0 }}>
                <span style={{ fontSize: 12, color: feedColors[item.type], flexShrink: 0, marginTop: 1 }}>{feedIcons[item.type]}</span>
                <div>
                  <div style={{ fontSize: 10, color: '#3a3028', fontFamily: 'JetBrains Mono, monospace', marginBottom: 2 }}>{item.time}</div>
                  <div style={{ fontSize: 11.5, color: '#7a6a5a', lineHeight: 1.5 }}>{item.text}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
