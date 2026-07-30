import { useState, useEffect } from 'react'
import StatusBadge from '../../components/StatusBadge'
import { tablesAPI, reservationsAPI } from '../../lib/api'
import type { Table, TableStatus } from '../../types'

const statusColors: Record<TableStatus, string> = {
  Available: '#2d5a27',
  Reserved: '#1a2d5a',
  Seated: '#5a4a1a',
  Dining: '#1a4a2d',
  Cleaning: '#3a2d24',
}

const statusBorderColors: Record<TableStatus, string> = {
  Available: 'rgba(123,196,126,0.4)',
  Reserved: 'rgba(126,179,240,0.4)',
  Seated: 'rgba(212,176,80,0.5)',
  Dining: 'rgba(110,196,160,0.4)',
  Cleaning: 'rgba(154,136,120,0.3)',
}

export default function FloorPlan() {
  const [tables, setTables] = useState<any[]>([])
  const [reservations, setReservations] = useState<any[]>([])
  const [selected, setSelected] = useState<Table | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([tablesAPI.getAll(), reservationsAPI.getAll()])
      .then(([tableData, resData]) => {
        if (tableData.success) setTables(tableData.data)
        if (resData.success) setReservations(resData.data)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  if (loading) return <div style={{ padding: 28, color: '#5a5048' }}>Loading...</div>

  const res = selected ? reservations.find(r => r.id === selected.reservation_id) : null

  const sections = [...new Set(tables.map(t => t.section))]

  const counts: Record<string, number> = {}
  tables.forEach(t => {
    const status = t.status || 'Available'
    counts[status] = (counts[status] || 0) + 1
  })
  const occupied = counts.Seated + counts.Dining
  const totalCovers = tables.filter(t => t.status === 'Seated' || t.status === 'Dining').reduce((a, t) => {
    const r = reservations.find(r => r.id === t.reservation_id)
    return a + (r ? r.guest_count : t.capacity)
  }, 0)

  return (
    <div style={{ padding: 28, display: 'flex', gap: 24, height: 'calc(100vh - 60px)', overflow: 'hidden' }}>
      {/* Floor grid */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 20, overflowY: 'auto' }}>
        {sections.map(section => (
          <div key={section}>
            <div style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>{section}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {tables.filter(t => t.section === section).map(t => (
                <button
                  key={t.id}
                  onClick={() => setSelected(selected?.id === t.id ? null : t)}
                  style={{
                    width: 110,
                    height: 90,
                    background: statusColors[t.status as TableStatus] || statusColors.Available,
                    border: `1.5px solid ${selected?.id === t.id ? '#c9a84c' : (statusBorderColors[t.status as TableStatus] || statusBorderColors.Available)}`,
                    borderRadius: 4,
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 4,
                    outline: selected?.id === t.id ? '2px solid rgba(201,168,76,0.3)' : 'none',
                    outlineOffset: 2,
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, color: '#f0ead8', fontWeight: 500 }}>{t.number}</div>
                  <div style={{ fontSize: 9, color: 'rgba(240,234,216,0.5)', fontFamily: 'JetBrains Mono, monospace' }}>{t.capacity} covers</div>
                  <StatusBadge type="table" value={t.status} small />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Right panel */}
      <div style={{ width: 280, display: 'flex', flexDirection: 'column', gap: 16 }}>
        {/* Occupancy summary */}
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ fontSize: 12, fontFamily: 'Playfair Display, serif', color: '#c9a84c', marginBottom: 14 }}>Live Occupancy</div>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 32, color: '#f0ead8', lineHeight: 1 }}>
            {Math.round((occupied / tables.length) * 100)}%
          </div>
          <div style={{ fontSize: 11, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', marginTop: 4, marginBottom: 16 }}>
            {occupied} of {tables.length} tables occupied
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {(Object.entries(counts) as [string, number][]).map(([status, count]) => (
              <div key={status} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <StatusBadge type="table" value={status as any} small />
                <span style={{ fontSize: 13, color: '#a09080', fontFamily: 'JetBrains Mono, monospace' }}>{count}</span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14, paddingTop: 14, borderTop: '1px solid rgba(201,168,76,0.1)' }}>
            <div style={{ fontSize: 11, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace' }}>Covers seated/dining</div>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, color: '#c9a84c' }}>{totalCovers}</div>
          </div>
        </div>

        {/* Table detail */}
        {selected ? (
          <div className="glass-card" style={{ padding: 20, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
              <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 16, color: '#f0ead8' }}>Table {selected.number}</div>
              <StatusBadge type="table" value={selected.status} small />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Row label="Section" value={selected.section} />
              <Row label="Capacity" value={`${selected.capacity} covers`} />
              {res ? (
                <>
                  <div style={{ borderTop: '1px solid rgba(201,168,76,0.1)', paddingTop: 12, marginTop: 4 }}>
                    <div style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>Guest</div>
                    <Row label="Name" value={res.guest_name} />
                    <Row label="Time" value={res.time} />
                    <Row label="Party" value={`${res.guest_count} guests`} />
                    {res.vip && <div style={{ marginTop: 8 }}><StatusBadge type="vip" value="" small /></div>}
                    {res.special_requests && (
                      <div style={{ marginTop: 10 }}>
                        <div style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Special Requests</div>
                        <p style={{ fontSize: 12, color: '#8a7a6a', margin: 0, lineHeight: 1.5 }}>{res.special_requests}</p>
                      </div>
                    )}
                  </div>
                </>
              ) : (
                <div style={{ fontSize: 12, color: '#5a5048', fontStyle: 'italic', marginTop: 8 }}>No reservation linked</div>
              )}
            </div>
          </div>
        ) : (
          <div className="glass-card" style={{ padding: 20, flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 24, marginBottom: 10, opacity: 0.3 }}>⊞</div>
              <div style={{ fontSize: 12, color: '#5a5048' }}>Select a table to view details</div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <span style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{label}</span>
      <span style={{ fontSize: 12, color: '#a09080' }}>{value}</span>
    </div>
  )
}
