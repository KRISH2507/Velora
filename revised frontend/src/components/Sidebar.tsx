import type { ManagerPage, OwnerPage } from '../types'

const managerNav: { id: ManagerPage | string; label: string; real: boolean }[] = [
  { id: 'overview', label: 'Overview', real: true },
  { id: 'reservations', label: 'Reservations', real: true },
  { id: 'floor-plan', label: 'Floor Plan', real: true },
  { id: 'service', label: 'Service', real: true },
  { id: 'staff', label: 'Staff', real: true },
  { id: 'menu', label: 'Menu Status', real: true },
  { id: 'inventory', label: 'Inventory', real: false },
  { id: 'advanced-service', label: 'Advanced Service', real: false },
]

const ownerNav: { id: OwnerPage | string; label: string; real: boolean }[] = [
  { id: 'overview', label: 'Overview', real: true },
  { id: 'satisfaction', label: 'Satisfaction', real: true },
  { id: 'analytics', label: 'Analytics', real: true },
  { id: 'staff', label: 'Staff', real: true },
  { id: 'settings', label: 'Settings', real: true },
  { id: 'menu-builder', label: 'Menu Builder', real: false },
  { id: 'inventory', label: 'Inventory', real: false },
  { id: 'forecasting', label: 'Forecasting', real: false },
]

interface Props {
  portal: 'manager' | 'owner'
  activePage: string
  onNavigate: (page: string) => void
  onLogout: () => void
  userName?: string
}

export default function Sidebar({ portal, activePage, onNavigate, onLogout, userName = 'Velora Manager' }: Props) {
  const nav = portal === 'manager' ? managerNav : ownerNav
  const subtitle = portal === 'manager' ? 'Management' : 'Executive'
  const roleLabel = portal === 'manager' ? 'Manager' : 'Owner'

  return (
    <aside style={{
      width: 200,
      minWidth: 200,
      background: '#0c0c0c',
      borderRight: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      position: 'sticky',
      top: 0,
    }}>
      {/* Logo block */}
      <div style={{ padding: '26px 22px 20px', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 20, fontWeight: 600, color: '#f0ead8', letterSpacing: '0.03em' }}>
          Velora
        </div>
        <div style={{ fontSize: 9, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#4a4038', marginTop: 3 }}>
          {subtitle}
        </div>
      </div>

      {/* Menu label */}
      <div style={{ padding: '16px 22px 8px', fontSize: 9, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.14em', color: '#3a3028' }}>
        Menu
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '0 10px', display: 'flex', flexDirection: 'column', gap: 1 }}>
        {nav.map(item => {
          const active = activePage === item.id && item.real
          const disabled = !item.real
          return (
            <button
              key={item.id}
              onClick={() => item.real && onNavigate(item.id)}
              disabled={disabled}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 9,
                padding: '8px 12px',
                borderRadius: 2,
                background: active ? 'rgba(201,168,76,0.1)' : 'transparent',
                border: '1px solid',
                borderColor: active ? 'rgba(201,168,76,0.22)' : 'transparent',
                color: disabled ? '#2e2820' : active ? '#c9a84c' : '#6a6050',
                cursor: disabled ? 'default' : 'pointer',
                width: '100%',
                textAlign: 'left',
                fontSize: 12.5,
                fontFamily: 'Inter, sans-serif',
                fontWeight: active ? 500 : 400,
                transition: 'all 0.12s ease',
              }}
              onMouseEnter={e => { if (!active && !disabled) { (e.currentTarget as HTMLButtonElement).style.color = '#a09080'; (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.02)' } }}
              onMouseLeave={e => { if (!active && !disabled) { (e.currentTarget as HTMLButtonElement).style.color = '#6a6050'; (e.currentTarget as HTMLButtonElement).style.background = 'transparent' } }}
            >
              {/* Tiny icon placeholder — square/grid */}
              <span style={{ width: 14, height: 14, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', opacity: disabled ? 0.25 : active ? 1 : 0.5 }}>
                <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
                  <rect x="0.5" y="0.5" width="4" height="4" rx="0.5" stroke="currentColor" strokeWidth="0.8" />
                  <rect x="6.5" y="0.5" width="4" height="4" rx="0.5" stroke="currentColor" strokeWidth="0.8" />
                  <rect x="0.5" y="6.5" width="4" height="4" rx="0.5" stroke="currentColor" strokeWidth="0.8" />
                  <rect x="6.5" y="6.5" width="4" height="4" rx="0.5" stroke="currentColor" strokeWidth="0.8" />
                </svg>
              </span>
              {item.label}
            </button>
          )
        })}
      </nav>

      {/* System status */}
      <div style={{ padding: '10px 18px', borderTop: '1px solid rgba(255,255,255,0.04)' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '5px 10px', background: 'rgba(30,70,30,0.4)', border: '1px solid rgba(80,160,80,0.2)', borderRadius: 2 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#4a9e4d', display: 'inline-block', boxShadow: '0 0 6px rgba(74,158,77,0.5)' }} />
          <span style={{ fontSize: 9.5, color: '#5a9a5a', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em' }}>System Online</span>
        </div>
      </div>

      {/* User info + logout */}
      <div style={{ padding: '10px 18px 18px', borderTop: '1px solid rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(201,168,76,0.15)', border: '1px solid rgba(201,168,76,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, color: '#c9a84c', fontWeight: 600, flexShrink: 0 }}>
          {userName.charAt(0)}
        </div>
        <div style={{ flex: 1, overflow: 'hidden' }}>
          <div style={{ fontSize: 11.5, color: '#a09080', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{userName}</div>
          <div style={{ fontSize: 9, color: '#4a4038', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{roleLabel}</div>
        </div>
        <button
          onClick={onLogout}
          title="Sign out"
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#3a3028', padding: 4, flexShrink: 0, transition: 'color 0.15s' }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#e07070' }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#3a3028' }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 2H2a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h3M9 10l3-3-3-3M12 7H5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
    </aside>
  )
}
