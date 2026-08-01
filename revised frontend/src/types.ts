export type Portal = 'manager' | 'owner'

export type ManagerPage = 'overview' | 'reservations' | 'floor-plan' | 'service' | 'staff' | 'menu'
export type OwnerPage = 'overview' | 'satisfaction' | 'analytics' | 'staff' | 'settings'

export type AppView =
  | { screen: 'login' }
  | { screen: 'manager'; page: ManagerPage }
  | { screen: 'owner'; page: OwnerPage }

export type TableStatus = 'Available' | 'Reserved' | 'Seated' | 'Dining' | 'Cleaning'
export type ShiftStatus = 'SCHEDULED' | 'LATE' | 'ON_SHIFT' | 'COMPLETED'
export type ReservationStatus = 'active' | 'cancelled'
export type Sentiment = 'positive' | 'neutral' | 'negative'

export interface Reservation {
  id: string
  guest_name: string
  guest_phone: string | null
  guest_email: string | null
  guest_count: number
  date: string
  time: string
  status: ReservationStatus
  vip: boolean
  special_requests: string
  table_id: string | null
  platform: 'manager' | 'mobile-app'
}

export interface Table {
  id: string
  number: number
  capacity: number
  section: string
  status: TableStatus
  reservation_id: string | null
}

export interface StaffMember {
  id: string
  name: string
  role: string
  section: string
}

export interface Shift {
  id: string
  staff_id: string
  start: string
  end: string
  status: ShiftStatus
  hourlyRate: number
}

export interface MenuItem {
  id: string
  name: string
  category: string
  price: number
  description: string
  isAvailable: boolean
}

export interface ServiceEvent {
  id: string
  table_id: string
  table_number: number
  event_type: string
  timestamp: string
  guest_name?: string
}

export interface Review {
  id: string
  guestName: string
  rating: number
  comment: string
  sentiment: Sentiment
  sentimentConfidence: number
  sentimentTheme: string
  date: string
}
