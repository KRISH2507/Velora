import { useState, useEffect } from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { ownerAPI } from '../../lib/api'
import KPICard from '../../components/KPICard'

type Range = '1W' | '1M' | '3M'

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: '#141414', border: '1px solid rgba(201,168,76,0.25)', borderRadius: 3, padding: '8px 12px' }}>
        <div style={{ fontSize: 10, color: '#6a6050', fontFamily: 'JetBrains Mono, monospace', marginBottom: 2 }}>{label}</div>
        <div style={{ fontSize: 16, color: '#c9a84c', fontFamily: 'Playfair Display, serif' }}>₹{payload[0].value.toLocaleString('en-IN')}</div>
      </div>
    )
  }
  return null
}

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const hours = ['18:00', '19:00', '20:00', '21:00', '22:00']

function heatColor(value: number) {
  const opacity = 0.1 + (value / 100) * 0.8
  return `rgba(201, 168, 76, ${opacity.toFixed(2)})`
}

export default function Analytics() {
  const [range, setRange] = useState<Range>('1W')
  const [data, setData] = useState<any[]>([])
  const [heatmapData, setHeatmapData] = useState<any[]>([])
  const [metrics, setMetrics] = useState<any>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    ownerAPI.getAnalytics(range)
      .then(response => {
        if (response.success) {
          const apiData = response.data
          // Transform chart data to match expected format
          const chartData = (apiData.monthlyChart || []).map((item: any) => ({
            date: item.label,
            revenue: item.value
          }))
          setData(chartData)
          
          // Transform heatmap data
          const heatmap = (apiData.heatmap || []).map((item: any) => ({
            day: item.day,
            hour: item.hour.toString().padStart(2, '0') + ':00',
            value: item.pct
          }))
          setHeatmapData(heatmap)
          
          // Set metrics
          setMetrics({
            revenue: apiData.totalRevenue || '₹0',
            revenueSub: apiData.growthPct !== undefined ? `${apiData.growthPct >= 0 ? '+' : ''}${apiData.growthPct}% vs. prior period` : 'No comparison data',
            reservationGrowth: apiData.reservationGrowth,
            vipMix: `${apiData.vipMixPct || 0}%`,
            vipMixSub: 'of total covers',
            occupancy: `${apiData.occupancyTrend || 0}%`,
            occupancySub: 'current floor status'
          })
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [range])

  if (loading) return <div style={{ padding: 32, color: '#5a5048' }}>Loading...</div>

  const growth = metrics.reservationGrowth

  return (
    <div style={{ padding: 28, maxWidth: 1200 }}>
      {/* Range selector */}
      <div style={{ display: 'flex', gap: 4, marginBottom: 28 }}>
        {(['1W', '1M', '3M'] as Range[]).map(r => (
          <button key={r} onClick={() => setRange(r)} style={{ padding: '6px 16px', borderRadius: 3, border: '1px solid', borderColor: range === r ? 'rgba(201,168,76,0.4)' : 'rgba(201,168,76,0.12)', background: range === r ? 'rgba(201,168,76,0.1)' : 'transparent', color: range === r ? '#c9a84c' : '#6a6050', fontSize: 11, fontFamily: 'JetBrains Mono, monospace', cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            {r}
          </button>
        ))}
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }}>
        <KPICard label="Revenue" value={metrics.revenue || '₹0'} sub={metrics.revenueSub || 'No data'} accent />
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Reservation Growth</div>
          {growth !== null && growth !== undefined ? (
            <>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 28, color: '#7bc47e', lineHeight: 1 }}>+{growth}%</div>
              <div style={{ fontSize: 11, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', marginTop: 6 }}>vs. prior {range}</div>
            </>
          ) : (
            <div style={{ fontSize: 12, color: '#4a4038', fontStyle: 'italic', marginTop: 8 }}>Insufficient historical data for {range} comparison</div>
          )}
        </div>
        <KPICard label="VIP Mix %" value={metrics.vipMix || '0%'} sub={metrics.vipMixSub || 'of total covers'} />
        <KPICard label="Occupancy %" value={metrics.occupancy || '0%'} sub={metrics.occupancySub || 'avg across service hours'} />
      </div>

      {/* Revenue chart */}
      <div className="glass-card" style={{ padding: '24px 24px 16px', marginBottom: 24 }}>
        <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, color: '#f0ead8', marginBottom: 4 }}>Revenue Trend</div>
        <div style={{ fontSize: 11, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', marginBottom: 20 }}>{range} view</div>
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={data} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
            <defs>
              <linearGradient id="analyticsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#c9a84c" stopOpacity={0.22} />
                <stop offset="95%" stopColor="#c9a84c" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="date" tick={{ fill: '#6a6050', fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#6a6050', fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }} axisLine={false} tickLine={false} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(201,168,76,0.15)', strokeWidth: 1 }} />
            <Area type="monotone" dataKey="revenue" stroke="#c9a84c" strokeWidth={1.5} fill="url(#analyticsGrad)" dot={false} activeDot={{ r: 4, fill: '#c9a84c', stroke: '#0b0b0b', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Heatmap */}
      <div className="glass-card" style={{ padding: 24 }}>
        <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, color: '#f0ead8', marginBottom: 4 }}>Occupancy Heatmap</div>
        <div style={{ fontSize: 11, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', marginBottom: 20 }}>Avg cover count by day × hour</div>
        <div style={{ display: 'grid', gridTemplateColumns: `80px repeat(${days.length}, 1fr)`, gap: 4 }}>
          {/* Header row */}
          <div />
          {days.map(d => (
            <div key={d} style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', textAlign: 'center', paddingBottom: 6 }}>{d}</div>
          ))}
          {/* Data rows */}
          {hours.map(hour => (
            <>
              <div key={hour} style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', display: 'flex', alignItems: 'center' }}>{hour}</div>
              {days.map(day => {
                const cell = heatmapData.find(h => h.day === day && h.hour === hour)
                const val = cell?.value ?? 0
                return (
                  <div
                    key={day}
                    title={`${day} ${hour}: ${val}% occupancy`}
                    style={{
                      height: 36,
                      borderRadius: 3,
                      background: heatColor(val),
                      border: '1px solid rgba(201,168,76,0.06)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 10,
                      color: val > 60 ? 'rgba(240,234,216,0.8)' : 'rgba(201,168,76,0.4)',
                      fontFamily: 'JetBrains Mono, monospace',
                      cursor: 'default',
                    }}
                  >
                    {val}
                  </div>
                )
              })}
            </>
          ))}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 16, justifyContent: 'flex-end' }}>
          <span style={{ fontSize: 10, color: '#4a4038', fontFamily: 'JetBrains Mono, monospace' }}>Low</span>
          {[0, 20, 40, 60, 80, 100].map(v => (
            <div key={v} style={{ width: 20, height: 12, borderRadius: 2, background: heatColor(v) }} />
          ))}
          <span style={{ fontSize: 10, color: '#7a6a5a', fontFamily: 'JetBrains Mono, monospace' }}>High</span>
        </div>
      </div>
    </div>
  )
}
