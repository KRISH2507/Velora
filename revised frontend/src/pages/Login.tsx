import { useState } from 'react'
import type { Portal } from '../types'

interface Props {
  onLogin: (portal: Portal) => void
  onBack: () => void
}

export default function Login({ onLogin, onBack }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [portal, setPortal] = useState<Portal>('manager')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      onLogin(portal)
    }, 900)
  }

  const inp: React.CSSProperties = {
    width: '100%',
    background: 'rgba(255,255,255,0.04)',
    border: '1px solid rgba(201,168,76,0.2)',
    borderRadius: 2,
    padding: '12px 14px',
    color: '#f0ead8',
    fontSize: 13,
    fontFamily: 'Inter, sans-serif',
    outline: 'none',
  }

  return (
    <div style={{ display: 'flex', height: '100vh', background: '#0a0a0a' }}>
      {/* Left — editorial photo */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&h=1000&fit=crop&auto=format"
          alt="Velora dining room"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to right, rgba(10,10,10,0.15) 0%, rgba(10,10,10,0.05) 60%, rgba(10,10,10,0.45) 100%)' }} />
        <div style={{ position: 'absolute', bottom: 52, left: 52 }}>
          <div style={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.18em', color: 'rgba(201,168,76,0.8)', marginBottom: 14 }}>
            In pursuit of excellence
          </div>
          <div style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 38, color: '#f0ead8', lineHeight: 1.2, textShadow: '0 2px 24px rgba(0,0,0,0.6)', maxWidth: 340 }}>
            Where every detail matters
          </div>
        </div>
      </div>

      {/* Right — form panel */}
      <div style={{ width: 420, background: '#0e0e0e', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '52px 44px', borderLeft: '1px solid rgba(201,168,76,0.1)', position: 'relative' }}>

        {/* Back arrow */}
        <button
          onClick={onBack}
          style={{ position: 'absolute', top: 24, left: 24, background: 'none', border: 'none', color: '#5a5048', cursor: 'pointer', fontSize: 12, fontFamily: 'JetBrains Mono, monospace', display: 'flex', alignItems: 'center', gap: 6 }}
          onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#c9a84c' }}
          onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#5a5048' }}
        >
          ← Back
        </button>

        <div style={{ marginBottom: 40 }}>
          <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 30, fontWeight: 500, color: '#f0ead8', letterSpacing: '0.03em' }}>Velora</div>
          <div style={{ fontSize: 10, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.14em', color: '#5a5048', marginTop: 4 }}>Fine Dining Management</div>
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div>
            <label style={{ display: 'block', fontSize: 10, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#5a5048', marginBottom: 7 }}>
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="name@velora.com"
              required
              style={inp}
              onFocus={e => { e.target.style.borderColor = 'rgba(201,168,76,0.5)' }}
              onBlur={e => { e.target.style.borderColor = 'rgba(201,168,76,0.2)' }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: 10, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#5a5048', marginBottom: 7 }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              style={inp}
              onFocus={e => { e.target.style.borderColor = 'rgba(201,168,76,0.5)' }}
              onBlur={e => { e.target.style.borderColor = 'rgba(201,168,76,0.2)' }}
            />
          </div>

          {/* Portal selector — subtle */}
          <div style={{ display: 'flex', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(201,168,76,0.12)', borderRadius: 2, overflow: 'hidden' }}>
            {(['manager', 'owner'] as Portal[]).map((p, i) => (
              <button
                key={p}
                type="button"
                onClick={() => setPortal(p)}
                style={{
                  flex: 1,
                  padding: '8px 0',
                  border: 'none',
                  borderRight: i === 0 ? '1px solid rgba(201,168,76,0.1)' : 'none',
                  background: portal === p ? 'rgba(201,168,76,0.1)' : 'transparent',
                  color: portal === p ? '#c9a84c' : '#4a4038',
                  fontSize: 10,
                  fontFamily: 'JetBrains Mono, monospace',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                {p === 'manager' ? 'Manager' : 'Owner'}
              </button>
            ))}
          </div>

          <button
            type="submit"
            disabled={loading}
            style={{
              marginTop: 4,
              padding: '14px 0',
              background: loading ? 'rgba(201,168,76,0.5)' : '#c9a84c',
              border: 'none',
              borderRadius: 2,
              color: '#0a0a0a',
              fontSize: 11,
              fontWeight: 700,
              fontFamily: 'JetBrains Mono, monospace',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'background 0.15s',
            }}
          >
            {loading ? 'Signing in…' : 'Sign In'}
          </button>
        </form>

        <div style={{ marginTop: 36, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', fontSize: 12, color: '#4a4038' }}>
          New manager?{' '}
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#7a6a50', fontSize: 12, fontFamily: 'Inter, sans-serif', textDecoration: 'underline', padding: 0 }}>
            Register with invite
          </button>
        </div>
      </div>
    </div>
  )
}
