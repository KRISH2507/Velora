import { useState, useEffect } from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { ownerAPI } from '../../lib/api'

export default function OwnerOverview() {
  const [overviewData, setOverviewData] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ownerAPI.getOverview()
      .then((response) => {
        if (response.success) {
          setOverviewData(response.data)
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading || !overviewData) return <div style={{ padding: 32, color: '#5a5048' }}>Loading...</div>

  const { kpis, chartData, activities, opsStatus } = overviewData

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: '#141414', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 2, padding: '7px 12px' }}>
        <div style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace' }}>{label}</div>
        <div style={{ fontSize: 18, color: '#c9a84c', fontFamily: 'Playfair Display, serif' }}>₹{payload[0].value.toLocaleString('en-IN')}</div>
      </div>
    )
  }
  return null
}

const feedIcons: Record<string, string> = { info: '◻', alert: '◆', success: '◉', action: '★' }
const feedColors: Record<string, string> = { info: '#7eb3f0', alert: '#e57373', success: '#7bc47e', action: '#c9a84c' }

  return (
    <div style={{ padding: '32px 28px', display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 1200 }}>
      {/* Heading */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div>
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 500, color: '#f0ead8', margin: 0, lineHeight: 1.1 }}>
            Executive Overview
          </h2>
          <div style={{ fontSize: 12, color: '#4a4038', fontFamily: 'Inter, sans-serif', marginTop: 7 }}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '6px 12px', background: opsStatus === 'Operations Normal' ? 'rgba(30,70,30,0.35)' : 'rgba(140,100,30,0.35)', border: `1px solid ${opsStatus === 'Operations Normal' ? 'rgba(80,160,80,0.2)' : 'rgba(200,150,80,0.2)'}`, borderRadius: 2, marginTop: 4 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: opsStatus === 'Operations Normal' ? '#4a9e4d' : '#d4a84c', display: 'inline-block' }} />
          <span style={{ fontSize: 10, color: opsStatus === 'Operations Normal' ? '#5a9a5a' : '#b4984c', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{opsStatus}</span>
        </div>
      </div>

      {/* KPI row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {kpis.map((kpi: any, index: number) => {
          const ghosts = ['dollar', 'person', 'vip', 'tables']
          return (
            <div key={kpi.label} style={{ background: '#141414', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 2, padding: '20px 20px 18px', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', bottom: -8, right: -4, color: '#fff', opacity: 0.04 }}>
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.6">
                  {ghosts[index] === 'dollar' && <><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></>}
                  {ghosts[index] === 'person' && <><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></>}
                  {ghosts[index] === 'vip' && <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />}
                  {ghosts[index] === 'tables' && <><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" /></>}
                </svg>
              </div>
              <div style={{ fontSize: 9.5, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#4a4038', marginBottom: 6 }}>{kpi.label}</div>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, color: '#f0ead8', lineHeight: 1 }}>{kpi.value}</div>
              <div style={{ fontSize: 11, color: '#4a9e4d', marginTop: 6 }}>{kpi.trend}</div>
            </div>
          )
        })}
      </div>

      {/* Revenue chart + briefing */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 16 }}>
        <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 2, padding: '20px 20px 12px' }}>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, color: '#f0ead8', marginBottom: 4 }}>Revenue Trajectory</div>
          <div style={{ fontSize: 10, color: '#3a3028', fontFamily: 'JetBrains Mono, monospace', marginBottom: 18 }}>This week — daily revenue</div>
          <ResponsiveContainer width="100%" height={185}>
            <AreaChart data={chartData} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
              <defs>
                <linearGradient id="revOGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c9a84c" stopOpacity={0.18} />
                  <stop offset="95%" stopColor="#c9a84c" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="label" tick={{ fill: '#3a3028', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#3a3028', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v / 1000).toFixed(0)}k`} />
              <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(201,168,76,0.1)', strokeWidth: 1 }} />
              <Area type="monotone" dataKey="value" stroke="#c9a84c" strokeWidth={1.5} fill="url(#revOGrad)" dot={false} activeDot={{ r: 3, fill: '#c9a84c', stroke: '#0a0a0a', strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 2, padding: '18px 18px', overflowY: 'auto', maxHeight: 300 }}>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 15, color: '#f0ead8', marginBottom: 14 }}>Briefing Feed</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {activities.map((item: any, i: number) => (
              <div key={item.id} style={{ display: 'flex', gap: 10, paddingBottom: 11, borderBottom: i < activities.length - 1 ? '1px solid rgba(255,255,255,0.03)' : 'none', paddingTop: i > 0 ? 11 : 0 }}>
                <span style={{ fontSize: 12, color: feedColors[item.status], flexShrink: 0, marginTop: 1 }}>{feedIcons[item.status]}</span>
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
