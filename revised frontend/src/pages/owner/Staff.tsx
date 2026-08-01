import { useState, useEffect } from 'react'
import StatusBadge from '../../components/StatusBadge'
import { ownerAPI } from '../../lib/api'

interface StaffMember {
  id: string
  name: string
  role: string
  section: string | null
  hourlyRate: number
  hoursThisWeek: number
  Shift?: Array<{ status: string }>
  currentShift?: { status: string }
}

export default function OwnerStaff() {
  const [staff, setStaff] = useState<StaffMember[]>([])
  const [metrics, setMetrics] = useState<any>({})
  const [action, setAction] = useState<string>('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    ownerAPI.getStaff()
      .then(response => {
        if (response.success) {
          setStaff(response.data.staff || [])
          setAction(response.data.action || '')
          // Map backend response to expected metrics format
          setMetrics({
            weeklyPayroll: `₹${Math.round(response.data.weeklyPayroll || 0).toLocaleString('en-IN')}`,
            shiftCompletion: `${response.data.shiftCompletionRate || 0}%`,
            laborRevRatio: `${response.data.laborToRevenueRatio || 0}%`,
            payrollStatus: response.data.weeklyPayroll > 28000 ? 'Above projections' : 'In line with projections'
          })
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div style={{ padding: 32, color: '#5a5048' }}>Loading...</div>

  return (
    <div style={{ padding: '32px 28px', maxWidth: 1100 }}>
      {/* Page heading */}
      <div style={{ marginBottom: 28 }}>
        <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, fontWeight: 500, color: '#f0ead8', margin: 0, lineHeight: 1.1 }}>
          Staff & Labor Analytics
        </h2>
        <div style={{ fontSize: 12, color: '#4a4038', fontFamily: 'Inter, sans-serif', marginTop: 7 }}>
          Labor costs, scheduling, and personnel performance insights
        </div>
      </div>

      {/* Insight banner */}
      <div style={{ padding: '13px 18px', background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 2, marginBottom: 24, display: 'flex', alignItems: 'flex-start', gap: 10 }}>
        <span style={{ color: '#5a8a6a', fontSize: 13, flexShrink: 0, marginTop: 1 }}>→</span>
        <span style={{ fontSize: 12.5, color: '#6a7a6a', lineHeight: 1.55 }}>
          {action || 'Labor metrics optimal for current volume.'}
        </span>
      </div>

      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginBottom: 28 }}>
        <div style={{ background: '#141414', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 2, padding: '20px 20px 18px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', bottom: -8, right: -4, color: '#fff', opacity: 0.04 }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.6"><line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" /></svg>
          </div>
          <div style={{ fontSize: 9.5, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#4a4038', marginBottom: 6 }}>Weekly Payroll</div>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, color: '#f0ead8', lineHeight: 1 }}>{metrics.weeklyPayroll || '₹0'}</div>
          <div style={{ fontSize: 11, color: '#4a9e4d', marginTop: 6 }}>{metrics.payrollStatus || 'In line with projections'}</div>
        </div>

        <div style={{ background: '#141414', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 2, padding: '20px 20px 18px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', bottom: -8, right: -4, color: '#fff', opacity: 0.04 }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.6"><circle cx="12" cy="12" r="10" /><polyline points="12,6 12,12 16,14" /></svg>
          </div>
          <div style={{ fontSize: 9.5, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#4a4038', marginBottom: 6 }}>Shift Completion</div>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, color: '#f0ead8', lineHeight: 1 }}>{metrics.shiftCompletion || '0%'}</div>
          <div style={{ fontSize: 11, color: '#4a9e4d', marginTop: 6 }}>Scheduled shifts completed</div>
        </div>

        <div style={{ background: '#141414', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 2, padding: '20px 20px 18px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', bottom: -8, right: -4, color: '#fff', opacity: 0.04 }}>
            <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /></svg>
          </div>
          <div style={{ fontSize: 9.5, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#4a4038', marginBottom: 6 }}>Labor / Rev Ratio</div>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, color: '#f0ead8', lineHeight: 1 }}>{metrics.laborRevRatio || '0%'}</div>
          <div style={{ fontSize: 11, color: '#4a9e4d', marginTop: 6 }}>Payroll vs weekly revenue</div>
        </div>
      </div>

      {/* Key Personnel */}
      <div style={{ fontSize: 18, fontFamily: 'Playfair Display, serif', color: '#f0ead8', marginBottom: 16 }}>Key Personnel Directory</div>
      <div style={{ background: '#0f0f0f', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              {['Employee', 'Role', 'Section', 'Status', 'Hours (WTD)', 'Rate / hr', 'Est. Payroll'].map(h => (
                <th key={h} style={{ padding: '11px 16px', textAlign: 'left', fontSize: 10, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#3a3028', fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {staff.map((s, i) => {
              const shift = s.currentShift || (s.Shift && s.Shift.length > 0 ? s.Shift[0] : null)
              const weeklyHours = s.hoursThisWeek || 0
              const estimatedPayroll = weeklyHours * s.hourlyRate
              return (
                <tr key={s.id} style={{ borderBottom: i < staff.length - 1 ? '1px solid rgba(255,255,255,0.03)' : 'none' }}>
                  <td style={{ padding: '13px 16px', fontSize: 13, color: '#d0c0a0' }}>
                    {s.name.split(' ')[0]} {s.name.split(' ').slice(-1)[0][0]}.
                  </td>
                  <td style={{ padding: '13px 16px', fontSize: 11, color: '#8a7840', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 600 }}>{s.role}</td>
                  <td style={{ padding: '13px 16px', fontSize: 12, color: '#5a5048' }}>{s.section || '—'}</td>
                  <td style={{ padding: '13px 16px' }}>
                    {shift ? <StatusBadge type="shift" value={shift.status} small /> : <span style={{ fontSize: 11, color: '#3a3028' }}>—</span>}
                  </td>
                  <td style={{ padding: '13px 16px', color: '#7a6a50', fontSize: 12, fontFamily: 'JetBrains Mono, monospace' }}>{weeklyHours.toFixed(0)}h</td>
                  <td style={{ padding: '13px 16px', color: '#5a5048', fontSize: 12, fontFamily: 'JetBrains Mono, monospace' }}>₹{s.hourlyRate}</td>
                  <td style={{ padding: '13px 16px', color: '#c9a84c', fontSize: 12, fontFamily: 'JetBrains Mono, monospace', fontWeight: 600 }}>₹{estimatedPayroll.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
