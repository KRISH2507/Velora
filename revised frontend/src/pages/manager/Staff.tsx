import { useState } from 'react'
import StatusBadge from '../../components/StatusBadge'
import { staff, shifts as initialShifts } from '../../data/mockData'
import type { ShiftStatus } from '../../types'

export default function Staff() {
  const [shifts, setShifts] = useState(initialShifts)

  const checkIn = (shiftId: string) => {
    setShifts(prev => prev.map(s => s.id === shiftId ? { ...s, status: 'ON_SHIFT' as ShiftStatus } : s))
  }

  const rows = staff.map(s => {
    const shift = shifts.find(sh => sh.staff_id === s.id)
    return { ...s, shift }
  })

  return (
    <div style={{ padding: 28, maxWidth: 1100 }}>
      <div style={{ fontSize: 11, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 24 }}>
        {rows.filter(r => r.shift?.status === 'ON_SHIFT').length} on shift · {rows.filter(r => r.shift?.status === 'LATE').length} late · {rows.filter(r => r.shift?.status === 'SCHEDULED').length} incoming
      </div>

      <div className="glass-card" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(201,168,76,0.12)' }}>
              {['Name', 'Role', 'Section', 'Shift', 'Status', 'Action'].map(h => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 10, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#5a5048', fontWeight: 500 }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={row.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)' }}>
                <td style={{ padding: '14px 16px' }}>
                  <div style={{ fontSize: 13, color: '#f0ead8', fontWeight: 500 }}>{row.name}</div>
                </td>
                <td style={{ padding: '14px 16px', color: '#8a7a6a', fontSize: 12 }}>{row.role}</td>
                <td style={{ padding: '14px 16px', color: '#6a6050', fontSize: 11, fontFamily: 'JetBrains Mono, monospace' }}>{row.section}</td>
                <td style={{ padding: '14px 16px', color: '#6a6050', fontSize: 11, fontFamily: 'JetBrains Mono, monospace', whiteSpace: 'nowrap' }}>
                  {row.shift ? `${row.shift.start} – ${row.shift.end}` : '—'}
                </td>
                <td style={{ padding: '14px 16px' }}>
                  {row.shift ? <StatusBadge type="shift" value={row.shift.status} small /> : <span style={{ fontSize: 11, color: '#5a5048' }}>—</span>}
                </td>
                <td style={{ padding: '14px 16px' }}>
                  {row.shift && row.shift.status !== 'ON_SHIFT' && row.shift.status !== 'COMPLETED' ? (
                    <button
                      onClick={() => checkIn(row.shift!.id)}
                      style={{ padding: '5px 14px', background: 'rgba(201,168,76,0.12)', border: '1px solid rgba(201,168,76,0.3)', borderRadius: 2, color: '#c9a84c', fontSize: 11, cursor: 'pointer', fontFamily: 'Inter, sans-serif', fontWeight: 500 }}
                    >
                      Check In
                    </button>
                  ) : (
                    <span style={{ fontSize: 11, color: '#3a3028' }}>—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
