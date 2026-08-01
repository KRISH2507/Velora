import { useState, useEffect } from 'react'
import StatusBadge from '../../components/StatusBadge'
import { tablesAPI, reservationsAPI, serviceAPI } from '../../lib/api'
import type { TableStatus, ServiceEvent } from '../../types'

const statusOptions: TableStatus[] = ['Available', 'Seated', 'Dining', 'Cleaning', 'Reserved']

export default function Service() {
  const [tables, setTables] = useState<any[]>([])
  const [reservations, setReservations] = useState<any[]>([])
  const [events, setEvents] = useState<ServiceEvent[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    Promise.all([serviceAPI.getLive(), serviceAPI.getTimeline()])
      .then(([liveData, timelineData]) => {
        if (liveData.success) {
          setTables(liveData.data.tables || [])
          setReservations(liveData.data.reservations || [])
        }
        if (timelineData.success) setEvents(timelineData.data || [])
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  const updateStatus = async (tableId: string, status: TableStatus) => {
    try {
      await serviceAPI.updateTableStatus(tableId, status)
      loadData()
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) return <div style={{ padding: 28, color: '#5a5048' }}>Loading...</div>

  return (
    <div style={{ padding: 28, display: 'flex', gap: 24, height: 'calc(100vh - 60px)', overflow: 'hidden' }}>
      {/* Table cards */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ fontSize: 11, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 20 }}>
          {tables.length} tables — {tables.filter(t => t.status === 'Dining' || t.status === 'Seated').length} active
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 14 }}>
          {tables.map(t => {
            const res = reservations.find(r => r.id === t.reservation_id)
            return (
              <div key={t.id} className="glass-card" style={{ padding: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                  <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 18, color: '#f0ead8' }}>Table {t.number}</div>
                  <StatusBadge type="table" value={t.status} small />
                </div>
                {res ? (
                  <div style={{ marginBottom: 12 }}>
                    <div style={{ fontSize: 13, color: '#c0b090', fontWeight: 500, display: 'flex', alignItems: 'center', gap: 6 }}>
                      {res.guest_name}
                      {res.vip && <StatusBadge type="vip" value="" small />}
                    </div>
                    <div style={{ fontSize: 11, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', marginTop: 3 }}>
                      Party of {res.guest_count} · {res.time}
                    </div>
                  </div>
                ) : (
                  <div style={{ fontSize: 12, color: '#5a5048', fontStyle: 'italic', marginBottom: 12 }}>No active reservation</div>
                )}
                <div>
                  <label style={{ display: 'block', fontSize: 9, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 5 }}>Update State</label>
                  <select
                    value={t.status}
                    onChange={e => updateStatus(t.id, e.target.value as TableStatus)}
                    style={{ width: '100%', background: '#1a1a1a', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 3, padding: '6px 9px', color: '#b8a98a', fontSize: 11, fontFamily: 'Inter, sans-serif', cursor: 'pointer', outline: 'none' }}
                  >
                    {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Timeline sidebar */}
      <div style={{ width: 280, display: 'flex', flexDirection: 'column' }}>
        <div className="glass-card" style={{ flex: 1, padding: 20, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 0 }}>
          <div style={{ fontSize: 13, fontFamily: 'Playfair Display, serif', color: '#f0ead8', marginBottom: 16 }}>Live Service Timeline</div>
          {events.length === 0 ? (
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontSize: 24, opacity: 0.25 }}>◉</div>
              <div style={{ fontSize: 12, color: '#5a5048' }}>No service events yet</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {events.map((ev, i) => (
                <div key={ev.id} style={{ display: 'flex', gap: 12, paddingBottom: 14, paddingLeft: 4, position: 'relative' }}>
                  {i < events.length - 1 && (
                    <div style={{ position: 'absolute', left: 8, top: 20, bottom: 0, width: 1, background: 'rgba(201,168,76,0.1)' }} />
                  )}
                  <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#c9a84c', marginTop: 4, flexShrink: 0, opacity: i === 0 ? 1 : 0.5 }} />
                  <div>
                    <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap', marginBottom: 2 }}>
                      <span style={{ fontSize: 10, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace' }}>{ev.timestamp}</span>
                      <span style={{ fontSize: 11, color: '#c0b090' }}>T{ev.table_number}</span>
                      <StatusBadge type="table" value={ev.event_type as any} small />
                    </div>
                    {ev.guest_name && <div style={{ fontSize: 11, color: '#6a6050' }}>{ev.guest_name}</div>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
