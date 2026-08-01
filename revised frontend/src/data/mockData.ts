import type { Reservation, Table, StaffMember, Shift, MenuItem, ServiceEvent, Review } from '../types'

export const reservations: Reservation[] = [
  { id: 'r1', guest_name: 'James Whitmore', guest_phone: '+44 7700 900123', guest_email: 'j.whitmore@whitmore.co.uk', guest_count: 4, date: '2026-07-30', time: '19:00', status: 'active', vip: true, special_requests: 'Anniversary — champagne on arrival, window table preferred', table_id: 't3', platform: 'manager' },
  { id: 'r2', guest_name: 'Elena Marchetti', guest_phone: null, guest_email: 'elena.m@gmail.com', guest_count: 2, date: '2026-07-30', time: '19:30', status: 'active', vip: true, special_requests: 'Severe nut allergy. Notify chef.', table_id: 't1', platform: 'mobile-app' },
  { id: 'r3', guest_name: 'Thomas & Catherine Holt', guest_phone: '+44 7911 456789', guest_email: null, guest_count: 6, date: '2026-07-30', time: '20:00', status: 'active', vip: false, special_requests: 'Two vegetarian guests', table_id: 't6', platform: 'manager' },
  { id: 'r4', guest_name: 'Priya Sharma', guest_phone: '+44 7826 112233', guest_email: 'priya@sharma.io', guest_count: 3, date: '2026-07-30', time: '20:30', status: 'active', vip: false, special_requests: '', table_id: 't4', platform: 'mobile-app' },
  { id: 'r5', guest_name: 'Sir Robert Fincham', guest_phone: '+44 7700 987654', guest_email: 'rfincham@fincham.com', guest_count: 2, date: '2026-07-30', time: '21:00', status: 'active', vip: true, special_requests: 'Preferred sommelier: Marcus. Krug if available.', table_id: 't2', platform: 'manager' },
  { id: 'r6', guest_name: 'Nadia Volkov', guest_phone: null, guest_email: 'nadia.v@volkov.ru', guest_count: 4, date: '2026-07-30', time: '21:30', status: 'active', vip: false, special_requests: '', table_id: null, platform: 'mobile-app' },
  { id: 'r7', guest_name: 'David Chen', guest_phone: '+44 7501 334455', guest_email: null, guest_count: 2, date: '2026-07-30', time: '19:00', status: 'cancelled', vip: false, special_requests: '', table_id: null, platform: 'mobile-app' },
  { id: 'r8', guest_name: 'Isabelle Laurent', guest_phone: '+44 7923 667788', guest_email: 'i.laurent@laurent.fr', guest_count: 5, date: '2026-07-30', time: '20:00', status: 'active', vip: true, special_requests: 'Gluten-free tasting menu required', table_id: 't5', platform: 'manager' },
]

export const tables: Table[] = [
  { id: 't1', number: 1, capacity: 2, section: 'Garden View', status: 'Seated', reservation_id: 'r2' },
  { id: 't2', number: 2, capacity: 2, section: 'Garden View', status: 'Reserved', reservation_id: 'r5' },
  { id: 't3', number: 3, capacity: 4, section: 'Main Floor', status: 'Dining', reservation_id: 'r1' },
  { id: 't4', number: 4, capacity: 4, section: 'Main Floor', status: 'Available', reservation_id: null },
  { id: 't5', number: 5, capacity: 6, section: 'Private Room', status: 'Reserved', reservation_id: 'r8' },
  { id: 't6', number: 6, capacity: 8, section: 'Private Room', status: 'Dining', reservation_id: 'r3' },
  { id: 't7', number: 7, capacity: 2, section: 'Bar Adjacent', status: 'Cleaning', reservation_id: null },
  { id: 't8', number: 8, capacity: 4, section: 'Bar Adjacent', status: 'Available', reservation_id: null },
  { id: 't9', number: 9, capacity: 4, section: 'Main Floor', status: 'Available', reservation_id: null },
  { id: 't10', number: 10, capacity: 2, section: 'Garden View', status: 'Available', reservation_id: null },
  { id: 't11', number: 11, capacity: 6, section: 'Main Floor', status: 'Dining', reservation_id: null },
  { id: 't12', number: 12, capacity: 4, section: 'Bar Adjacent', status: 'Reserved', reservation_id: null },
]

export const staff: StaffMember[] = [
  { id: 's1', name: 'Marcus Delacroix', role: 'Head Sommelier', section: 'Floor' },
  { id: 's2', name: 'Priya Nair', role: 'Senior Waiter', section: 'Garden View' },
  { id: 's3', name: 'Aleksei Petrov', role: 'Waiter', section: 'Main Floor' },
  { id: 's4', name: 'Claire Fontaine', role: 'Waitress', section: 'Private Room' },
  { id: 's5', name: 'James Okafor', role: 'Runner', section: 'Bar Adjacent' },
  { id: 's6', name: 'Mei Lin', role: 'Host', section: 'Entrance' },
]

export const shifts: Shift[] = [
  { id: 'sh1', staff_id: 's1', start: '17:00', end: '23:00', status: 'ON_SHIFT', hourlyRate: 22 },
  { id: 'sh2', staff_id: 's2', start: '17:30', end: '23:30', status: 'ON_SHIFT', hourlyRate: 16 },
  { id: 'sh3', staff_id: 's3', start: '18:00', end: '00:00', status: 'LATE', hourlyRate: 15 },
  { id: 'sh4', staff_id: 's4', start: '18:00', end: '00:00', status: 'SCHEDULED', hourlyRate: 15 },
  { id: 'sh5', staff_id: 's5', start: '17:00', end: '22:00', status: 'ON_SHIFT', hourlyRate: 13 },
  { id: 'sh6', staff_id: 's6', start: '16:00', end: '22:00', status: 'ON_SHIFT', hourlyRate: 14 },
]

export const menuItems: MenuItem[] = [
  { id: 'm1', name: 'Chef\'s Tasting Menu', category: 'Tasting', price: 165, description: 'Seven courses — market-driven, seasonal', isAvailable: true },
  { id: 'm2', name: 'Vegetarian Tasting Menu', category: 'Tasting', price: 145, description: 'Seven courses, entirely plant-forward', isAvailable: true },
  { id: 'm3', name: 'Oysters Rockefeller', category: 'Starters', price: 28, description: 'Spinach, Pernod beurre blanc, Oscietra caviar', isAvailable: true },
  { id: 'm4', name: 'Foie Gras Torchon', category: 'Starters', price: 34, description: 'Brioche, Sauternes jelly, micro herbs', isAvailable: false },
  { id: 'm5', name: 'Hand-Dived Scallops', category: 'Starters', price: 32, description: 'Cauliflower purée, truffle, hazelnuts', isAvailable: true },
  { id: 'm6', name: 'Wagyu Beef Tenderloin', category: 'Mains', price: 95, description: 'A5 grade, bone marrow jus, pommes soufflé', isAvailable: true },
  { id: 'm7', name: 'Dry-Aged Duck Breast', category: 'Mains', price: 58, description: '28-day aged, cherry, chicory, black garlic', isAvailable: true },
  { id: 'm8', name: 'Wild Turbot', category: 'Mains', price: 72, description: 'Brown butter, capers, heritage potatoes', isAvailable: false },
  { id: 'm9', name: 'Valrhona Chocolate Sphere', category: 'Desserts', price: 18, description: 'Salted caramel, Madagascan vanilla', isAvailable: true },
  { id: 'm10', name: 'Seasonal Soufflé', category: 'Desserts', price: 16, description: 'Allow 20 minutes — blackcurrant tonight', isAvailable: true },
  { id: 'm11', name: 'Cheese Trolley', category: 'Desserts', price: 22, description: 'Selection of 12 artisan cheeses with accompaniments', isAvailable: true },
  { id: 'm12', name: 'Krug Grande Cuvée', category: 'Wines', price: 320, description: 'Champagne NV, 187ml', isAvailable: true },
  { id: 'm13', name: 'Château Margaux 2015', category: 'Wines', price: 680, description: 'Bordeaux, 750ml', isAvailable: false },
  { id: 'm14', name: 'Sancerre Blanc 2023', category: 'Wines', price: 95, description: 'Loire Valley, Henri Bourgeois', isAvailable: true },
]

export const serviceEvents: ServiceEvent[] = [
  { id: 'se1', table_id: 't3', table_number: 3, event_type: 'Seated', timestamp: '19:04', guest_name: 'James Whitmore' },
  { id: 'se2', table_id: 't1', table_number: 1, event_type: 'Seated', timestamp: '19:33', guest_name: 'Elena Marchetti' },
  { id: 'se3', table_id: 't3', table_number: 3, event_type: 'Dining', timestamp: '19:48', guest_name: 'James Whitmore' },
  { id: 'se4', table_id: 't6', table_number: 6, event_type: 'Seated', timestamp: '20:06', guest_name: 'Thomas & Catherine Holt' },
  { id: 'se5', table_id: 't6', table_number: 6, event_type: 'Dining', timestamp: '20:24', guest_name: 'Thomas & Catherine Holt' },
  { id: 'se6', table_id: 't7', table_number: 7, event_type: 'Cleaning', timestamp: '20:31' },
]

export const reviews: Review[] = [
  { id: 'rv1', guestName: 'James W.', rating: 5, comment: 'An extraordinary evening. The wagyu was transcendent, and Marcus\'s wine pairing was inspired. Every detail considered.', sentiment: 'positive', sentimentConfidence: 0.97, sentimentTheme: 'Food quality & service', date: '2026-07-28' },
  { id: 'rv2', guestName: 'Elena M.', rating: 5, comment: 'The team\'s handling of my allergy was professional and reassuring. I dined without a single concern. Truly exceptional.', sentiment: 'positive', sentimentConfidence: 0.94, sentimentTheme: 'Dietary accommodation', date: '2026-07-27' },
  { id: 'rv3', guestName: 'Anonymous', rating: 3, comment: 'Food was excellent but the pace between courses felt rushed after 21:00. Ambiance is stunning though.', sentiment: 'neutral', sentimentConfidence: 0.78, sentimentTheme: 'Service pacing', date: '2026-07-26' },
  { id: 'rv4', guestName: 'Priya S.', rating: 4, comment: 'Beautiful space, excellent wine list. The chocolate sphere was the highlight of the meal.', sentiment: 'positive', sentimentConfidence: 0.88, sentimentTheme: 'Desserts & ambiance', date: '2026-07-25' },
  { id: 'rv5', guestName: 'Robert F.', rating: 5, comment: 'Velora continues to justify every star. Marcus remembered my preferences from six months ago. That is rare.', sentiment: 'positive', sentimentConfidence: 0.99, sentimentTheme: 'Personalisation & recognition', date: '2026-07-24' },
  { id: 'rv6', guestName: 'D. Chen', rating: 2, comment: 'Wait time at bar exceeded 25 minutes. Reservation was on time but the table wasn\'t ready. Disappointing for this price point.', sentiment: 'negative', sentimentConfidence: 0.91, sentimentTheme: 'Wait times', date: '2026-07-23' },
]

export const pacingData = [
  { time: '18:00', covers: 8 },
  { time: '18:30', covers: 14 },
  { time: '19:00', covers: 28 },
  { time: '19:30', covers: 42 },
  { time: '20:00', covers: 54 },
  { time: '20:30', covers: 52 },
  { time: '21:00', covers: 44 },
  { time: '21:30', covers: 30 },
  { time: '22:00', covers: 14 },
]

export const revenueTrendData = [
  { date: 'Mon', revenue: 12400 },
  { date: 'Tue', revenue: 9800 },
  { date: 'Wed', revenue: 14600 },
  { date: 'Thu', revenue: 16200 },
  { date: 'Fri', revenue: 21800 },
  { date: 'Sat', revenue: 24500 },
  { date: 'Sun', revenue: 18900 },
]

export const revenueMonthlyData = [
  { date: 'W1', revenue: 88400 },
  { date: 'W2', revenue: 92600 },
  { date: 'W3', revenue: 86200 },
  { date: 'W4', revenue: 104800 },
]

export const heatmapData: { day: string; hour: string; value: number }[] = []
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const hours = ['18:00', '19:00', '20:00', '21:00', '22:00']
const heatPattern: Record<string, number[]> = {
  Mon: [20, 45, 60, 50, 25],
  Tue: [15, 40, 55, 45, 20],
  Wed: [25, 55, 70, 60, 30],
  Thu: [30, 60, 75, 65, 35],
  Fri: [45, 80, 95, 85, 55],
  Sat: [50, 90, 100, 90, 60],
  Sun: [35, 70, 85, 70, 40],
}
days.forEach(day => hours.forEach((hour, i) => heatmapData.push({ day, hour, value: heatPattern[day][i] })))

export const briefingFeed = [
  { type: 'reservation', time: '19:00', text: 'James Whitmore — Table 3, party of 4 (VIP). Anniversary.' },
  { type: 'review', time: '18:42', text: 'New 5★ review: "Every detail considered."' },
  { type: 'service', time: '20:31', text: 'Table 7 moved to Cleaning after early departure.' },
  { type: 'reservation', time: '21:00', text: 'Sir Robert Fincham — Table 2, party of 2 (VIP). Krug requested.' },
  { type: 'review', time: '17:55', text: 'New 3★ review mentions pace between courses post-21:00.' },
  { type: 'reservation', time: '21:30', text: 'Nadia Volkov — 4 covers. Table assignment pending.' },
  { type: 'service', time: '20:06', text: 'Table 6 seated — Thomas & Catherine Holt, party of 6.' },
]
