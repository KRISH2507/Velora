import { useState } from 'react'

interface Props {
  portal: 'manager' | 'owner'
  userName?: string
}

export default function Topbar({ portal, userName = 'Velora Manager' }: Props) {
  const [notif, setNotif] = useState(3)
  const portalLabel = portal === 'manager' ? 'Manager' : 'Owner'
  const roleBadge = portal === 'manager' ? 'MANAGER' : 'OWNER'

  return (
    <header style={{
      height: 52,
      background: '#0c0c0c',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      alignItems: 'center',
      padding: '0 24px',
      gap: 16,
      position: 'sticky',
      top: 0,
      zIndex: 10,
      flexShrink: 0,
    }}>
      {/* Brand + portal ID */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 12, fontFamily: 'JetBrains Mono, monospace', color: '#8a7a6a', letterSpacing: '0.04em', fontWeight: 600 }}>
          VELORA {portalLabel.toUpperCase()}
        </span>
        <span style={{ color: 'rgba(255,255,255,0.15)', fontSize: 14 }}>|</span>
        <span style={{ fontSize: 10, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#c9a84c' }}>
          {roleBadge}
        </span>
      </div>

      <div style={{ flex: 1 }} />

      {/* Search */}
      <div style={{ position: 'relative' }}>
        <input
          placeholder="Search bookings…"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: 2,
            padding: '5px 11px 5px 28px',
            color: '#7a6a5a',
            fontSize: 11,
            fontFamily: 'Inter, sans-serif',
            width: 190,
            outline: 'none',
          }}
          onFocus={e => { e.target.style.borderColor = 'rgba(201,168,76,0.3)' }}
          onBlur={e => { e.target.style.borderColor = 'rgba(255,255,255,0.08)' }}
        />
        <svg style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)', color: '#4a4038' }} width="12" height="12" viewBox="0 0 12 12" fill="none">
          <circle cx="5" cy="5" r="3.5" stroke="currentColor" strokeWidth="1.2" />
          <path d="M8 8l2.5 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </div>

      {/* Bell */}
      <button
        onClick={() => setNotif(0)}
        style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', color: '#4a4038', padding: 6, borderRadius: 2, transition: 'color 0.15s', display: 'flex', alignItems: 'center' }}
        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#c9a84c' }}
        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#4a4038' }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M8 1.5A5 5 0 0 0 3 6.5v3L1.5 11h13L13 9.5v-3A5 5 0 0 0 8 1.5Z" stroke="currentColor" strokeWidth="1.2" />
          <path d="M6.5 11.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        {notif > 0 && (
          <span style={{ position: 'absolute', top: 2, right: 2, width: 14, height: 14, borderRadius: '50%', background: '#c9a84c', color: '#0a0a0a', fontSize: 8, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'JetBrains Mono, monospace' }}>
            {notif}
          </span>
        )}
      </button>

      {/* Settings */}
      <button
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#4a4038', padding: 6, borderRadius: 2, transition: 'color 0.15s', display: 'flex', alignItems: 'center' }}
        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#c9a84c' }}
        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#4a4038' }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <circle cx="8" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.2" />
          <path d="M8 1v2M8 13v2M1 8h2M13 8h2M2.93 2.93l1.41 1.41M11.66 11.66l1.41 1.41M2.93 13.07l1.41-1.41M11.66 4.34l1.41-1.41" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      </button>

      {/* Logout */}
      <button
        style={{ background: 'rgba(224,112,112,0.08)', border: '1px solid rgba(224,112,112,0.2)', borderRadius: 2, cursor: 'pointer', color: '#8a5050', padding: '5px 8px', transition: 'all 0.15s', display: 'flex', alignItems: 'center' }}
        onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#e07070'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(224,112,112,0.4)' }}
        onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#8a5050'; (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(224,112,112,0.2)' }}
      >
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M5 2H2a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h3M9 10l3-3-3-3M12 7H5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </header>
  )
}
