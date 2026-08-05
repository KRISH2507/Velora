import { useState, useEffect } from 'react'
import { ownerAPI, getUser } from '../../lib/api'

interface Manager {
  id: string
  name: string
  email: string
  isActive: boolean
  createdAt: string
}

interface Invite {
  id: string
  email: string
  inviteCode: string
  expiresAt: string
  isUsed: boolean
}

const inp = (style?: React.CSSProperties): React.CSSProperties => ({
  background: '#1a1a1a',
  border: '1px solid rgba(201,168,76,0.2)',
  borderRadius: 3,
  padding: '9px 12px',
  color: '#f0ead8',
  fontSize: 13,
  fontFamily: 'Inter, sans-serif',
  outline: 'none',
  width: '100%',
  ...style,
})

export default function Settings() {
  const user = getUser()
  const [name, setName] = useState(user?.name || '')
  const [email, setEmail] = useState(user?.email || '')
  const [managers, setManagers] = useState<Manager[]>([])
  const [invites, setInvites] = useState<Invite[]>([])
  const [inviteEmail, setInviteEmail] = useState('')
  const [savedProfile, setSavedProfile] = useState(false)
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [passwordSaved, setPasswordSaved] = useState(false)

  useEffect(() => {
    Promise.all([ownerAPI.getManagers(), ownerAPI.getManagerInvites()])
      .then(([mgrsResp, invResp]) => {
        if (mgrsResp.success) setManagers(mgrsResp.data || [])
        if (invResp.success) setInvites(invResp.data || [])
      })
      .catch(console.error)
  }, [])

  const generateInvite = () => {
    if (!inviteEmail.trim()) return
    ownerAPI.createManagerInvite(inviteEmail)
      .then(response => {
        if (response.success) {
          setInvites(prev => [response.data, ...prev])
          setInviteEmail('')
        }
      })
      .catch(err => alert(err.message))
  }

  const revokeInvite = (id: string) => {
    ownerAPI.deleteManagerInvite(id)
      .then(() => setInvites(prev => prev.filter(i => i.id !== id)))
      .catch(err => alert(err.message))
  }

  const deactivateManager = (id: string, name: string) => {
    if (!confirm(`Are you sure you want to deactivate ${name}? They will no longer be able to log in.`)) {
      return
    }
    ownerAPI.deactivateManager(id)
      .then(() => {
        setManagers(prev => prev.map(m => m.id === id ? { ...m, isActive: false } : m))
      })
      .catch(err => alert(err.message))
  }

  const saveProfile = () => {
    ownerAPI.updateProfile({ name, email })
      .then(() => {
        setSavedProfile(true)
        setTimeout(() => setSavedProfile(false), 2000)
      })
      .catch(err => alert(err.message))
  }

  const updatePassword = () => {
    if (!currentPassword || !newPassword) return
    ownerAPI.updatePassword(currentPassword, newPassword)
      .then(() => {
        setPasswordSaved(true)
        setCurrentPassword('')
        setNewPassword('')
        setTimeout(() => setPasswordSaved(false), 2000)
      })
      .catch(err => alert(err.message))
  }

  const Section = ({ title }: { title: string }) => (
    <div style={{ fontSize: 10, color: '#c9a84c', fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 12 }}>
      {title}
      <div style={{ flex: 1, height: 1, background: 'rgba(201,168,76,0.12)' }} />
    </div>
  )

  return (
    <div style={{ padding: 28, maxWidth: 780, display: 'flex', flexDirection: 'column', gap: 36 }}>
      {/* Account Settings */}
      <div>
        <Section title="Account Settings" />
        <div className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            {[['Full Name', name, setName], ['Email Address', email, setEmail]].map(([label, value, setter]) => (
              <div key={label as string}>
                <label style={{ display: 'block', fontSize: 10, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#5a5048', marginBottom: 6 }}>{label as string}</label>
                <input value={value as string} onChange={e => (setter as any)(e.target.value)} style={inp()} onFocus={e => { e.target.style.borderColor = 'rgba(201,168,76,0.4)' }} onBlur={e => { e.target.style.borderColor = 'rgba(201,168,76,0.2)' }} />
              </div>
            ))}
          </div>
          <button onClick={saveProfile} style={{ padding: '8px 20px', background: '#c9a84c', border: 'none', borderRadius: 3, color: '#0b0b0b', fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
            {savedProfile ? '✓ Saved' : 'Save Profile'}
          </button>
        </div>
      </div>

      {/* Password */}
      <div>
        <Section title="Change Password" />
        <div className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 20 }}>
            <div>
              <label style={{ display: 'block', fontSize: 10, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#5a5048', marginBottom: 6 }}>Current Password</label>
              <input type="password" value={currentPassword} onChange={e => setCurrentPassword(e.target.value)} placeholder="••••••••" style={inp()} onFocus={e => { e.target.style.borderColor = 'rgba(201,168,76,0.4)' }} onBlur={e => { e.target.style.borderColor = 'rgba(201,168,76,0.2)' }} />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: 10, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#5a5048', marginBottom: 6 }}>New Password</label>
              <input type="password" value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder="••••••••" style={inp()} onFocus={e => { e.target.style.borderColor = 'rgba(201,168,76,0.4)' }} onBlur={e => { e.target.style.borderColor = 'rgba(201,168,76,0.2)' }} />
            </div>
          </div>
          <button onClick={updatePassword} style={{ padding: '8px 20px', background: 'transparent', border: '1px solid rgba(201,168,76,0.3)', borderRadius: 3, color: '#c9a84c', fontSize: 12, cursor: 'pointer' }}>{passwordSaved ? '✓ Password Updated' : 'Update Password'}</button>
        </div>
      </div>

      {/* Manager Invites */}
      <div>
        <Section title="Manager Invites" />
        <div className="glass-card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
            <input value={inviteEmail} onChange={e => setInviteEmail(e.target.value)} placeholder="manager@velora.com" type="email" style={inp({ flex: 1, width: 'auto' })} onFocus={e => { e.target.style.borderColor = 'rgba(201,168,76,0.4)' }} onBlur={e => { e.target.style.borderColor = 'rgba(201,168,76,0.2)' }} />
            <button onClick={generateInvite} style={{ padding: '9px 20px', background: '#c9a84c', border: 'none', borderRadius: 3, color: '#0b0b0b', fontSize: 12, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap' }}>
              Generate Invite
            </button>
          </div>
          {invites.length === 0 ? (
            <div style={{ fontSize: 12, color: '#4a4038', fontStyle: 'italic', textAlign: 'center', padding: '20px 0' }}>No active invites</div>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(201,168,76,0.08)' }}>
                  {['Email', 'Code', 'Expires', 'Action'].map(h => (
                    <th key={h} style={{ padding: '8px 12px', textAlign: 'left', fontSize: 10, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#4a4038', fontWeight: 500 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {invites.map(inv => (
                  <tr key={inv.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                    <td style={{ padding: '10px 12px', fontSize: 12, color: '#a09080' }}>{inv.email}</td>
                    <td style={{ padding: '10px 12px', fontFamily: 'JetBrains Mono, monospace', fontSize: 11, color: '#c9a84c', letterSpacing: '0.05em' }}>{inv.inviteCode}</td>
                    <td style={{ padding: '10px 12px', fontSize: 11, color: '#6a6050', fontFamily: 'JetBrains Mono, monospace' }}>{new Date(inv.expiresAt).toISOString().split('T')[0]}</td>
                    <td style={{ padding: '10px 12px' }}>
                      <button onClick={() => revokeInvite(inv.id)} disabled={inv.isUsed} style={{ padding: '3px 10px', background: 'rgba(224,112,112,0.1)', border: '1px solid rgba(224,112,112,0.25)', borderRadius: 2, color: '#e07070', fontSize: 11, cursor: inv.isUsed ? 'not-allowed' : 'pointer', opacity: inv.isUsed ? 0.5 : 1 }}>{inv.isUsed ? 'Used' : 'Revoke'}</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* Managers list */}
      <div>
        <Section title="Managers" />
        <div className="glass-card" style={{ overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(201,168,76,0.1)' }}>
                {['Name', 'Email', 'Status', 'Joined', 'Action'].map(h => (
                  <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 10, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#5a5048', fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {managers.map((m, i) => (
                <tr key={m.id} style={{ borderBottom: i < managers.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                  <td style={{ padding: '12px 16px', fontSize: 13, color: '#f0ead8', fontWeight: 500 }}>{m.name}</td>
                  <td style={{ padding: '12px 16px', fontSize: 12, color: '#8a7a6a' }}>{m.email}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ 
                      fontSize: 10, 
                      fontFamily: 'JetBrains Mono, monospace', 
                      padding: '3px 8px', 
                      borderRadius: 2,
                      background: m.isActive ? 'rgba(123,196,126,0.1)' : 'rgba(224,112,112,0.1)',
                      border: `1px solid ${m.isActive ? 'rgba(123,196,126,0.25)' : 'rgba(224,112,112,0.25)'}`,
                      color: m.isActive ? '#7bc47e' : '#e07070',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      {m.isActive ? 'Active' : 'Deactivated'}
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px', fontSize: 11, color: '#5a5048', fontFamily: 'JetBrains Mono, monospace' }}>{new Date(m.createdAt).toISOString().split('T')[0]}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <button 
                      onClick={() => deactivateManager(m.id, m.name)} 
                      disabled={!m.isActive}
                      style={{ 
                        padding: '4px 12px', 
                        background: 'rgba(224,112,112,0.1)', 
                        border: '1px solid rgba(224,112,112,0.25)', 
                        borderRadius: 2, 
                        color: '#e07070', 
                        fontSize: 11, 
                        cursor: m.isActive ? 'pointer' : 'not-allowed', 
                        opacity: m.isActive ? 1 : 0.4 
                      }}
                    >
                      {m.isActive ? 'Deactivate' : 'Deactivated'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
