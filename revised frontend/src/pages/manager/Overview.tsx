import { useState, useEffect } from 'react'
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import KPICard from '../../components/KPICard'
import { reservationsAPI, tablesAPI } from '../../lib/api'

export default function ManagerOverview() {
  const [reservations, setReservations] = useState<any[]>([])
  const [tables, setTables] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [pacingData, setPacingData] = useState<any[]>([])

  useEffect(() => {
    Promise.all([reservationsAPI.getAll(), tablesAPI.getAll()])
      .then(([resData, tableData]) => {
        if (resData.success) setReservations(resData.data)
        if (tableData.success) setTables(tableData.data)
        
        // Generate pacing from reservations
        const pacing: Record<string, number> = {}
        resData.data?.forEach((r: any) => {
          const time = new Date(r.reservation_time).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
          const hour = time.split(':')[0] + ':00'
          pacing[hour] = (pacing[hour] || 0) + r.guest_count
        })
        setPacingData(Object.entries(pacing).map(([time, covers]) => ({ time, covers })))
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div style={{ padding: 32, color: '#5a5048' }}>Loading...</div>

  const activeRes = reservations.filter(r => r.status === 'CONFIRMED' || r.status === 'PENDING')
  const pendingRes = activeRes.filter(r => !r.table_id)
  const vipCount = activeRes.filter(r => r.vip).length
  const diningTables = tables.filter(t => t.status === 'Dining' || t.status === 'Seated').length
  const totalTables = tables.length
  const floorPct = Math.round((diningTables / totalTables) * 100)
  const totalCovers = activeRes.reduce((a, r) => a + r.guest_count, 0)

const alerts = [
  {
    label: 'Peak Congestion',
    detail: 'Occupancy steady. No major peaks expected.',
    color: '#e07070',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M8 2L14.5 13.5H1.5L8 2Z" stroke="#e07070" strokeWidth="1.2" strokeLinejoin="round" /><path d="M8 6v4M8 11v1" stroke="#e07070" strokeWidth="1.2" strokeLinecap="round" /></svg>
    ),
  },
  {
    label: 'VIP Arrivals',
    detail: `No VIPs arriving in the next 30 minutes.`,
    color: '#c9a84c',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><polygon points="8,1 10.06,5.18 14.73,5.86 11.37,9.13 12.12,13.79 8,11.62 3.88,13.79 4.63,9.13 1.27,5.86 5.94,5.18" stroke="#c9a84c" strokeWidth="1.2" strokeLinejoin="round" /></svg>
    ),
  },
  {
    label: 'Turnover Rate',
    detail: 'Turnover rate is tracking at standard operational pacing.',
    color: '#7bc47e',
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><polyline points="1,12 5,7 9,9 15,3" stroke="#7bc47e" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    ),
  },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: '#141414', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 2, padding: '7px 12px' }}>
        <div style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace' }}>{label}</div>
        <div style={{ fontSize: 18, color: '#c9a84c', fontFamily: 'Playfair Display, serif' }}>{payload[0].value}</div>
      </div>
    )
  }
  return null
}

  return (
    <div style={{ padding: '32px 28px', display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 1100 }}>
      {/* Page heading */}
      <div>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 500, color: '#f0ead8', margin: 0, lineHeight: 1.1 }}>
          Tonight's Overview
        </h2>
        <div style={{ fontSize: 11, color: '#4a4038', fontFamily: 'Inter, sans-serif', marginTop: 6 }}>
          Thursday, July 2, 2026
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        <KPICard label="Tonight's Covers" value={totalCovers} sub={`${floorPct}% floor in use`} accent ghost="covers" />
        <KPICard label="Reservations" value={activeRes.length} sub={`${pendingRes.length} pending confirmation`} ghost="reservations" />
        <KPICard label="VIP Guests" value={vipCount} sub="arriving tonight" ghost="vip" />
        <KPICard label="Tables Active" value={`${diningTables}`} sub={`of ${totalTables} total`} ghost="tables" />
      </div>

      {/* Alert cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {alerts.map(a => (
          <div key={a.label} style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 2, padding: '16px 18px', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{ flexShrink: 0, marginTop: 2 }}>{a.icon}</div>
            <div>
              <div style={{ fontSize: 12, color: a.color, fontWeight: 600, marginBottom: 5 }}>{a.label}</div>
              <div style={{ fontSize: 12, color: '#5a5048', lineHeight: 1.5 }}>{a.detail}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Pacing chart */}
      <div style={{ background: '#111', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 2, padding: '20px 20px 12px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 18 }}>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, color: '#f0ead8' }}>Tonight's Pacing Flow</div>
          <div style={{ fontSize: 10, color: '#3a3028', fontFamily: 'JetBrains Mono, monospace' }}>From live bookings</div>
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <AreaChart data={pacingData} margin={{ top: 4, right: 4, bottom: 0, left: -24 }}>
            <defs>
              <linearGradient id="paceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#c9a84c" stopOpacity={0.18} />
                <stop offset="95%" stopColor="#c9a84c" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="time" tick={{ fill: '#3a3028', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#3a3028', fontSize: 10, fontFamily: 'JetBrains Mono, monospace' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(201,168,76,0.12)', strokeWidth: 1 }} />
            <Area type="monotone" dataKey="covers" stroke="#c9a84c" strokeWidth={1.5} fill="url(#paceGrad)" dot={false} activeDot={{ r: 3, fill: '#c9a84c', stroke: '#0a0a0a', strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
