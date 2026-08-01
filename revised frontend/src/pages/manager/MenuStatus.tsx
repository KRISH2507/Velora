import { useState, useEffect } from 'react'
import { menuAPI } from '../../lib/api'

export default function MenuStatus() {
  const [items, setItems] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadData()
  }, [])

  const loadData = () => {
    menuAPI.getAll()
      .then((data) => {
        if (data.success) setItems(data.data || [])
      })
      .catch(console.error)
      .finally(() => setLoading(false))
  }

  const toggle = async (id: string) => {
    const item = items.find(i => i.id === id)
    if (!item) return
    try {
      await menuAPI.updateAvailability(id, !item.isAvailable)
      loadData()
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) return <div style={{ padding: 28, color: '#5a5048' }}>Loading...</div>

  const categories = [...new Set(items.map(i => i.category))]
  const unavailable = items.filter(i => !i.isAvailable).length

  return (
    <div style={{ padding: 28, maxWidth: 1100 }}>
      <div style={{ fontSize: 11, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 24 }}>
        {items.length} items · {unavailable} unavailable (86'd)
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
        {categories.map(cat => {
          const catItems = items.filter(i => i.category === cat)
          return (
            <div key={cat}>
              <div style={{ fontSize: 10, color: '#c9a84c', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 12, display: 'flex', alignItems: 'center', gap: 12 }}>
                {cat}
                <div style={{ flex: 1, height: 1, background: 'rgba(201,168,76,0.12)' }} />
              </div>
              <div className="glass-card" style={{ overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid rgba(201,168,76,0.08)' }}>
                      {['Item', 'Description', 'Price', 'Available'].map(h => (
                        <th key={h} style={{ padding: '10px 16px', textAlign: h === 'Price' || h === 'Available' ? 'center' : 'left', fontSize: 10, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4a4038', fontWeight: 500 }}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {catItems.map((item, i) => (
                      <tr
                        key={item.id}
                        style={{
                          borderBottom: i < catItems.length - 1 ? '1px solid rgba(255,255,255,0.03)' : 'none',
                          opacity: item.isAvailable ? 1 : 0.45,
                          background: item.isAvailable ? 'transparent' : 'rgba(120,30,30,0.06)',
                        }}
                      >
                        <td style={{ padding: '13px 16px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ fontSize: 13, color: '#f0ead8', fontWeight: 500 }}>{item.name}</span>
                            {!item.isAvailable && (
                              <span style={{ fontSize: 9, fontFamily: 'JetBrains Mono, monospace', fontWeight: 700, padding: '2px 5px', background: 'rgba(224,112,112,0.2)', color: '#e07070', border: '1px solid rgba(224,112,112,0.35)', borderRadius: 2 }}>86</span>
                            )}
                          </div>
                        </td>
                        <td style={{ padding: '13px 16px', color: '#6a6050', fontSize: 12, maxWidth: 280 }}>
                          <span style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{item.description}</span>
                        </td>
                        <td style={{ padding: '13px 16px', textAlign: 'center', color: '#c9a84c', fontSize: 13, fontFamily: 'JetBrains Mono, monospace', fontWeight: 500 }}>
                          £{item.price}
                        </td>
                        <td style={{ padding: '13px 16px', textAlign: 'center' }}>
                          <label style={{ display: 'inline-flex', alignItems: 'center', cursor: 'pointer', position: 'relative' }}>
                            <input
                              type="checkbox"
                              checked={item.isAvailable}
                              onChange={() => toggle(item.id)}
                              style={{ appearance: 'none', width: 36, height: 20, borderRadius: 10, background: item.isAvailable ? 'rgba(201,168,76,0.35)' : 'rgba(255,255,255,0.08)', border: `1px solid ${item.isAvailable ? 'rgba(201,168,76,0.6)' : 'rgba(255,255,255,0.1)'}`, cursor: 'pointer', transition: 'all 0.2s ease', position: 'relative' }}
                            />
                            <span style={{ position: 'absolute', left: item.isAvailable ? 18 : 2, width: 16, height: 16, borderRadius: '50%', background: item.isAvailable ? '#c9a84c' : '#3a3028', transition: 'left 0.2s ease', top: 2, pointerEvents: 'none' }} />
                          </label>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
