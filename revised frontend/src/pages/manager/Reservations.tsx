import { useState, useEffect } from 'react'
import StatusBadge from '../../components/StatusBadge'
import { reservationsAPI, tablesAPI } from '../../lib/api'
import type { Reservation, ReservationStatus } from '../../types'

type Filter = 'all' | 'active' | 'cancelled'

export default function Reservations() {
  const [filter, setFilter] = useState<Filter>('all')
  const [data, setData] = useState<any[]>([])
  const [tables, setTables] = useState<any[]>([])
  const [modal, setModal] = useState<Reservation | 'new' | null>(null)
  const [form, setForm] = useState<Partial<Reservation>>({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    Promise.all([reservationsAPI.getAll(), tablesAPI.getAll()])
      .then(([resData, tableData]) => {
        if (resData.success) setData(resData.data)
        if (tableData.success) setTables(tableData.data)
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  const openCreate = () => {
    setForm({ status: 'CONFIRMED' as ReservationStatus, vip: false, guest_count: 2, date: new Date().toISOString().split('T')[0], time: '19:00', special_requests: '', guest_phone: '', guest_email: '', table_id: null })
    setModal('new')
  }

  const openEdit = (r: Reservation) => {
    setForm({ ...r })
    setModal(r)
  }

  const filtered = filter === 'all' ? data : data.filter(r => r.status === filter)

  const save = async () => {
    try {
      if (modal === 'new') {
        await reservationsAPI.create(form)
      } else {
        await reservationsAPI.update((modal as Reservation).id, form)
      }
      loadData()
      setModal(null)
    } catch (err) {
      console.error(err)
    }
  }

  const cancel = async (id: string) => {
    try {
      await reservationsAPI.delete(id)
      loadData()
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) return <div style={{ padding: 28, color: '#5a5048' }}>Loading...</div>

  const inp = (style?: React.CSSProperties): React.CSSProperties => ({
    background: '#1a1a1a',
    border: '1px solid rgba(201,168,76,0.2)',
    borderRadius: 3,
    padding: '8px 11px',
    color: '#f0ead8',
    fontSize: 12,
    fontFamily: 'Inter, sans-serif',
    outline: 'none',
    width: '100%',
    ...style,
  })

  return (
    <div style={{ padding: 28, maxWidth: 1200 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 24 }}>
        <div style={{ display: 'flex', gap: 4 }}>
          {(['all', 'active', 'cancelled'] as Filter[]).map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{ padding: '6px 14px', borderRadius: 3, border: '1px solid', borderColor: filter === f ? 'rgba(201,168,76,0.4)' : 'rgba(201,168,76,0.12)', background: filter === f ? 'rgba(201,168,76,0.1)' : 'transparent', color: filter === f ? '#c9a84c' : '#6a6050', fontSize: 11, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', cursor: 'pointer' }}>
              {f}
            </button>
          ))}
        </div>
        <button onClick={openCreate} style={{ padding: '8px 18px', background: '#c9a84c', border: 'none', borderRadius: 3, color: '#0b0b0b', fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
          + New Reservation
        </button>
      </div>

      {/* Table */}
      <div className="glass-card" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(201,168,76,0.12)' }}>
              {['Guest', 'Date / Time', 'Party', 'Table', 'Status', 'Platform', 'Special Requests', 'Actions'].map(h => (
                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 10, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#5a5048', fontWeight: 500, whiteSpace: 'nowrap' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => {
              const tbl = tables.find(t => t.id === r.table_id)
              return (
                <tr key={r.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)', opacity: r.status === 'cancelled' ? 0.55 : 1 }}>
                  <td style={{ padding: '12px 16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontSize: 13, color: '#f0ead8', fontWeight: 500 }}>{r.guest_name}</span>
                      {r.vip && <StatusBadge type="vip" value="" small />}
                    </div>
                    {r.guest_phone && <div style={{ fontSize: 11, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', marginTop: 2 }}>{r.guest_phone}</div>}
                  </td>
                  <td style={{ padding: '12px 16px', color: '#a09080', fontSize: 12, fontFamily: 'JetBrains Mono, monospace', whiteSpace: 'nowrap' }}>{r.date} {r.time}</td>
                  <td style={{ padding: '12px 16px', color: '#a09080', fontSize: 13, textAlign: 'center' }}>{r.guest_count}</td>
                  <td style={{ padding: '12px 16px', color: '#a09080', fontSize: 12, fontFamily: 'JetBrains Mono, monospace' }}>{tbl ? `T${tbl.number}` : '—'}</td>
                  <td style={{ padding: '12px 16px' }}><StatusBadge type="reservation" value={r.status} small /></td>
                  <td style={{ padding: '12px 16px' }}><StatusBadge type="platform" value={r.platform} small /></td>
                  <td style={{ padding: '12px 16px', maxWidth: 200 }}><span style={{ fontSize: 12, color: '#7a6a5a', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{r.special_requests || '—'}</span></td>
                  <td style={{ padding: '12px 16px', whiteSpace: 'nowrap' }}>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button onClick={() => openEdit(r)} style={{ padding: '4px 10px', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)', borderRadius: 2, color: '#c9a84c', fontSize: 11, cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>Edit</button>
                      {r.status === 'active' && <button onClick={() => cancel(r.id)} style={{ padding: '4px 10px', background: 'rgba(224,112,112,0.1)', border: '1px solid rgba(224,112,112,0.25)', borderRadius: 2, color: '#e07070', fontSize: 11, cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>Cancel</button>}
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      {modal !== null && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 }} onClick={() => setModal(null)}>
          <div onClick={e => e.stopPropagation()} style={{ background: '#141414', border: '1px solid rgba(201,168,76,0.25)', borderRadius: 4, padding: 32, width: 500, maxHeight: '85vh', overflowY: 'auto' }}>
            <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, color: '#f0ead8', marginBottom: 24 }}>
              {modal === 'new' ? 'New Reservation' : 'Edit Reservation'}
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {[['Guest Name', 'guest_name', 'text'], ['Email', 'guest_email', 'email'], ['Phone', 'guest_phone', 'tel'], ['Party Size', 'guest_count', 'number'], ['Date', 'date', 'date'], ['Time', 'time', 'time']].map(([label, key, type]) => (
                <div key={key}>
                  <label style={{ display: 'block', fontSize: 10, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#5a5048', marginBottom: 6 }}>{label}</label>
                  <input type={type} value={(form as any)[key] ?? ''} onChange={e => setForm(f => ({ ...f, [key]: type === 'number' ? +e.target.value : e.target.value }))} style={inp()} />
                </div>
              ))}
              <div>
                <label style={{ display: 'block', fontSize: 10, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#5a5048', marginBottom: 6 }}>Table</label>
                <select value={form.table_id ?? ''} onChange={e => setForm(f => ({ ...f, table_id: e.target.value || null }))} style={inp()}>
                  <option value="">— Unassigned —</option>
                  {tables.map(t => <option key={t.id} value={t.id}>Table {t.number} ({t.capacity} covers, {t.section})</option>)}
                </select>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingTop: 20 }}>
                <input type="checkbox" id="vip" checked={!!form.vip} onChange={e => setForm(f => ({ ...f, vip: e.target.checked }))} />
                <label htmlFor="vip" style={{ fontSize: 12, color: '#c9a84c', cursor: 'pointer' }}>VIP Guest</label>
              </div>
            </div>
            <div style={{ marginTop: 16 }}>
              <label style={{ display: 'block', fontSize: 10, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#5a5048', marginBottom: 6 }}>Special Requests</label>
              <textarea value={form.special_requests ?? ''} onChange={e => setForm(f => ({ ...f, special_requests: e.target.value }))} rows={3} style={{ ...inp(), resize: 'vertical' }} />
            </div>
            <div style={{ display: 'flex', gap: 10, marginTop: 24, justifyContent: 'flex-end' }}>
              <button onClick={() => setModal(null)} style={{ padding: '9px 20px', background: 'transparent', border: '1px solid rgba(201,168,76,0.2)', borderRadius: 3, color: '#6a6050', fontSize: 12, cursor: 'pointer' }}>Cancel</button>
              <button onClick={save} style={{ padding: '9px 20px', background: '#c9a84c', border: 'none', borderRadius: 3, color: '#0b0b0b', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>Save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
