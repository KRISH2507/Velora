import type { TableStatus, ShiftStatus, ReservationStatus, Sentiment } from '../types'

const tableColors: Record<TableStatus, { bg: string; text: string; dot: string }> = {
  Available: { bg: 'rgba(34,85,30,0.35)', text: '#7bc47e', dot: '#4a9e4d' },
  Reserved: { bg: 'rgba(30,50,100,0.35)', text: '#7eb3f0', dot: '#4a7ed4' },
  Seated: { bg: 'rgba(120,90,20,0.35)', text: '#d4b050', dot: '#c9a84c' },
  Dining: { bg: 'rgba(20,80,55,0.35)', text: '#6ec4a0', dot: '#3a9e7a' },
  Cleaning: { bg: 'rgba(50,40,30,0.35)', text: '#9a8878', dot: '#6a5848' },
}

const shiftColors: Record<ShiftStatus, { bg: string; text: string }> = {
  ON_SHIFT: { bg: 'rgba(120,90,20,0.35)', text: '#d4b050' },
  LATE: { bg: 'rgba(120,30,30,0.35)', text: '#e07070' },
  SCHEDULED: { bg: 'rgba(30,50,100,0.35)', text: '#7eb3f0' },
  COMPLETED: { bg: 'rgba(40,40,40,0.5)', text: '#6a6050' },
}

const sentimentColors: Record<Sentiment, { bg: string; text: string }> = {
  positive: { bg: 'rgba(34,85,30,0.35)', text: '#7bc47e' },
  neutral: { bg: 'rgba(80,70,20,0.35)', text: '#c4b050' },
  negative: { bg: 'rgba(120,30,30,0.35)', text: '#e07070' },
}

interface Props {
  type: 'table' | 'shift' | 'reservation' | 'sentiment' | 'vip' | 'platform'
  value: string
  small?: boolean
}

export default function StatusBadge({ type, value, small }: Props) {
  const size = small ? 'px-1.5 py-0.5 text-[10px]' : 'px-2 py-1 text-[11px]'
  const base = `inline-flex items-center gap-1 rounded-sm font-mono tracking-wide uppercase font-medium ${size}`

  if (type === 'vip') {
    return (
      <span className={base} style={{ background: 'rgba(201,168,76,0.18)', color: '#c9a84c', border: '1px solid rgba(201,168,76,0.35)' }}>
        ★ VIP
      </span>
    )
  }

  if (type === 'platform') {
    const isApp = value === 'mobile-app'
    return (
      <span className={base} style={{ background: isApp ? 'rgba(80,50,120,0.3)' : 'rgba(40,40,40,0.5)', color: isApp ? '#b08ce8' : '#6a6050', border: `1px solid ${isApp ? 'rgba(176,140,232,0.3)' : 'rgba(100,90,80,0.3)'}` }}>
        {isApp ? 'App' : 'Manager'}
      </span>
    )
  }

  if (type === 'reservation') {
    const active = value === 'active'
    return (
      <span className={base} style={{ background: active ? 'rgba(34,85,30,0.35)' : 'rgba(120,30,30,0.35)', color: active ? '#7bc47e' : '#e07070', border: `1px solid ${active ? 'rgba(123,196,126,0.3)' : 'rgba(224,112,112,0.3)'}` }}>
        <span style={{ width: 5, height: 5, borderRadius: '50%', background: active ? '#7bc47e' : '#e07070', display: 'inline-block' }} />
        {active ? 'Active' : 'Cancelled'}
      </span>
    )
  }

  if (type === 'sentiment') {
    const c = sentimentColors[value as Sentiment] || sentimentColors.neutral
    return (
      <span className={base} style={{ background: c.bg, color: c.text, border: `1px solid ${c.text}33` }}>
        {value}
      </span>
    )
  }

  if (type === 'table') {
    const c = tableColors[value as TableStatus] || tableColors.Available
    return (
      <span className={base} style={{ background: c.bg, color: c.text, border: `1px solid ${c.text}44` }}>
        <span style={{ width: 5, height: 5, borderRadius: '50%', background: c.dot, display: 'inline-block' }} />
        {value}
      </span>
    )
  }

  if (type === 'shift') {
    const c = shiftColors[value as ShiftStatus] || shiftColors.SCHEDULED
    return (
      <span className={base} style={{ background: c.bg, color: c.text, border: `1px solid ${c.text}44` }}>
        {value.replace('_', ' ')}
      </span>
    )
  }

  return <span className={base}>{value}</span>
}
