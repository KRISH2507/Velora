interface Props {
  onSignIn: () => void
}

export default function Landing({ onSignIn }: Props) {
  return (
    <div style={{ position: 'relative', height: '100vh', width: '100%', overflow: 'hidden', background: '#0a0a0a' }}>
      {/* Background photo grid */}
      <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 3 }}>
        {[
          'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=500&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=500&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=600&h=500&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=500&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=500&fit=crop&auto=format',
          'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=600&h=500&fit=crop&auto=format',
        ].map((url, i) => (
          <div key={i} style={{ overflow: 'hidden' }}>
            <img src={url} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.55 }} />
          </div>
        ))}
      </div>

      {/* Overlay gradient */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center, rgba(11,11,11,0.45) 0%, rgba(11,11,11,0.75) 100%)' }} />

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '0 24px' }}>
        <div style={{ fontFamily: 'Playfair Display, serif', fontSize: 72, fontWeight: 500, color: '#f0ead8', letterSpacing: '0.04em', lineHeight: 1, marginBottom: 8, textShadow: '0 2px 40px rgba(0,0,0,0.5)' }}>
          Velora
        </div>
        <div style={{ fontSize: 11, fontFamily: 'JetBrains Mono, monospace', textTransform: 'uppercase', letterSpacing: '0.2em', color: '#c9a84c', marginBottom: 28, opacity: 0.9 }}>
          Fine Dining Management
        </div>
        <p style={{ fontFamily: 'Playfair Display, serif', fontStyle: 'italic', fontSize: 18, color: 'rgba(240,234,216,0.75)', maxWidth: 520, lineHeight: 1.65, marginBottom: 48 }}>
          Where every table tells a story, and every moment is orchestrated to perfection.
        </p>
        <div style={{ display: 'flex', gap: 14 }}>
          <button
            onClick={onSignIn}
            style={{ padding: '13px 36px', background: '#c9a84c', border: 'none', borderRadius: 2, color: '#0a0a0a', fontSize: 12, fontWeight: 700, fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', transition: 'all 0.2s ease' }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = '#d4ba60' }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = '#c9a84c' }}
          >
            Sign In →
          </button>
          <button
            style={{ padding: '13px 36px', background: 'transparent', border: '1px solid rgba(240,234,216,0.35)', borderRadius: 2, color: 'rgba(240,234,216,0.75)', fontSize: 12, fontWeight: 500, fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', transition: 'border-color 0.2s ease' }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(201,168,76,0.5)'; (e.currentTarget as HTMLButtonElement).style.color = '#c9a84c' }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(240,234,216,0.35)'; (e.currentTarget as HTMLButtonElement).style.color = 'rgba(240,234,216,0.75)' }}
          >
            Learn More
          </button>
        </div>
      </div>
    </div>
  )
}
