// ===========================================================================
// EstelaOS — Datos mockeados (100% visual, sin backend)
// Hoteles de paso · Perú
// ===========================================================================

export type RoomStatus = 'disponible' | 'ocupada' | 'reservada' | 'limpieza' | 'fuera_servicio'
export type RoomType = 'Simple' | 'Doble' | 'Suite' | 'Jacuzzi' | 'VIP'
export type StayType = '3 horas' | '6 horas' | 'Noche completa'

export interface Room {
  id: string
  number: string
  floor: number
  type: RoomType
  status: RoomStatus
  price3h: number
  price6h: number
  priceNight: number
  guest?: string
  guestDoc?: string
  occupiedSince?: string // HH:MM
  endsAt?: string // HH:MM
  remainingMin?: number
  lastCleaning?: string
  amenities: string[]
}

export interface Reservation {
  id: string
  code: string
  room: string
  roomType: RoomType
  guest: string
  doc: string
  stayType: StayType
  checkIn: string
  checkOut: string
  total: number
  paid: number
  method: 'Efectivo' | 'Yape' | 'Plin' | 'Tarjeta' | 'Transferencia'
  status: 'Preconfirmada' | 'Activa' | 'Finalizada' | 'Cancelada' | 'Pendiente de pago'
  receptionist: string
  date: string
  notes?: string
}

export interface Guest {
  id: string
  name: string
  doc: string
  docType: 'DNI' | 'CE' | 'Pasaporte'
  birth: string
  nationality: string
  firstVisit: string
  visits: number
  lastRoom: string
  lastStay: StayType
  lastMethod: string
}

export interface CleaningTask {
  id: string
  room: string
  floor: number
  status: 'Pendiente' | 'En proceso' | 'Limpia' | 'Inspección requerida'
  assignee: string
  requestedAt: string
  priority: 'Alta' | 'Media' | 'Baja'
  type: 'Salida' | 'Mantenimiento' | 'Rutina'
}

export interface CashMovement {
  id: string
  time: string
  concept: string
  room?: string
  type: 'Ingreso' | 'Gasto'
  category: string
  method: string
  amount: number
  shift: 'Mañana' | 'Tarde' | 'Noche'
  user: string
}

export interface Expense {
  id: string
  date: string
  concept: string
  category: 'Limpieza' | 'Mantenimiento' | 'Servicios' | 'Personal' | 'Otros'
  amount: number
  method: string
  user: string
}

export interface AuditEvent {
  id: string
  time: string
  action: string
  detail: string
  user: string
  type: 'reserva' | 'pago' | 'limpieza' | 'precio' | 'liberacion' | 'cancelacion'
  risk: 'normal' | 'sospechoso' | 'critico'
}

export const HOTEL = {
  name: 'Hotel Aurora — Sede Surco',
  address: 'Av. Caminos del Inca 1234, Santiago de Surco, Lima',
  ruc: '20512345678',
  rooms: 24,
  floors: 4,
}

export const HOTELS = [
  { id: 'h1', name: 'Hotel Aurora — Surco', rooms: 24 },
  { id: 'h2', name: 'Hotel Aurora — Miraflores', rooms: 18 },
  { id: 'h3', name: 'Hotel Aurora — Los Olivos', rooms: 30 },
]

export const USER = {
  name: 'Carla Quispe',
  role: 'Administrador',
  initials: 'CQ',
}

export const ROLES = ['Dueño', 'Administrador', 'Recepcionista', 'Limpieza'] as const

// --- Habitaciones --------------------------------------------------------
const types: RoomType[] = ['Simple', 'Doble', 'Suite', 'Jacuzzi', 'VIP']
const amenitiesByType: Record<RoomType, string[]> = {
  Simple: ['TV LED', 'Wi-Fi', 'Agua caliente'],
  Doble: ['TV LED', 'Wi-Fi', 'Agua caliente', 'Frigobar'],
  Suite: ['Smart TV', 'Wi-Fi', 'Frigobar', 'Aire acondicionado'],
  Jacuzzi: ['Smart TV', 'Jacuzzi', 'Wi-Fi', 'Luces LED', 'Frigobar'],
  VIP: ['Smart TV 55"', 'Jacuzzi', 'Sonido', 'Aire acondicionado', 'Minibar premium'],
}
const priceByType: Record<RoomType, [number, number, number]> = {
  Simple: [35, 55, 90],
  Doble: [45, 70, 120],
  Suite: [60, 95, 160],
  Jacuzzi: [80, 130, 220],
  VIP: [110, 180, 300],
}

const statusCycle: RoomStatus[] = [
  'ocupada', 'disponible', 'limpieza', 'reservada', 'disponible',
  'ocupada', 'disponible', 'limpieza', 'ocupada', 'disponible',
  'fuera_servicio', 'disponible', 'ocupada', 'reservada', 'disponible',
  'limpieza', 'ocupada', 'disponible', 'disponible', 'ocupada',
  'disponible', 'limpieza', 'reservada', 'disponible',
]

const guestNames = ['—', 'J. Ramírez', 'M. Torres', 'L. Flores', 'P. Castro', 'R. Vega', 'A. Salas', 'D. Núñez', 'S. Rojas', 'C. Mendoza']

export const ROOMS: Room[] = Array.from({ length: 24 }, (_, i) => {
  const floor = Math.floor(i / 6) + 1
  const num = `${floor}0${(i % 6) + 1}`
  const type = types[i % 5]
  const [p3, p6, pn] = priceByType[type]
  const status = statusCycle[i]
  const occupied = status === 'ocupada'
  const remaining = occupied ? [42, 18, 125, 95, 8, 60, 150][i % 7] : undefined
  return {
    id: `r${i + 1}`,
    number: num,
    floor,
    type,
    status,
    price3h: p3,
    price6h: p6,
    priceNight: pn,
    guest: occupied ? guestNames[(i % 8) + 1] : undefined,
    guestDoc: occupied ? `4${(7000000 + i * 137).toString().slice(0, 7)}` : undefined,
    occupiedSince: occupied ? ['13:20', '14:05', '11:40', '12:10', '15:30', '10:15', '09:50'][i % 7] : undefined,
    endsAt: occupied ? ['16:20', '17:05', '14:40', '15:10', '18:30', '13:15', '12:50'][i % 7] : undefined,
    remainingMin: remaining,
    lastCleaning: ['Hoy 08:30', 'Hoy 09:15', 'Ayer 22:40', 'Hoy 07:50', 'Hoy 10:20', 'Ayer 23:10'][i % 6],
    amenities: amenitiesByType[type],
  }
})

export const roomStatusMeta: Record<RoomStatus, { label: string; color: string; bg: string; dot: string; ring: string }> = {
  disponible: { label: 'Disponible', color: 'text-success', bg: 'bg-success/10', dot: 'bg-success', ring: 'border-success/30' },
  ocupada: { label: 'Ocupada', color: 'text-danger', bg: 'bg-danger/10', dot: 'bg-danger', ring: 'border-danger/30' },
  reservada: { label: 'Reservada', color: 'text-violet-600', bg: 'bg-violet-500/10', dot: 'bg-violet-500', ring: 'border-violet-500/30' },
  limpieza: { label: 'En limpieza', color: 'text-warning', bg: 'bg-warning/10', dot: 'bg-warning', ring: 'border-warning/30' },
  fuera_servicio: { label: 'Fuera de servicio', color: 'text-night-500', bg: 'bg-night-100', dot: 'bg-night-400', ring: 'border-night-300' },
}

// --- Reservas ------------------------------------------------------------
const receptionists = ['Lucía Paredes', 'Marco Díaz', 'Elena Soto', 'Jorge Ríos']
const methods: Reservation['method'][] = ['Efectivo', 'Yape', 'Plin', 'Tarjeta', 'Transferencia']
const stayTypes: StayType[] = ['3 horas', '6 horas', 'Noche completa']
const resStatus: Reservation['status'][] = ['Activa', 'Finalizada', 'Preconfirmada', 'Pendiente de pago', 'Cancelada', 'Finalizada', 'Activa']

export const RESERVATIONS: Reservation[] = Array.from({ length: 28 }, (_, i) => {
  const room = ROOMS[i % 24]
  const stay = stayTypes[i % 3]
  const price = stay === '3 horas' ? room.price3h : stay === '6 horas' ? room.price6h : room.priceNight
  const status = resStatus[i % 7]
  const paid = status === 'Pendiente de pago' ? 0 : status === 'Cancelada' ? 0 : price
  const hour = 9 + (i % 12)
  return {
    id: `res${i + 1}`,
    code: `RSV-${(1042 + i).toString()}`,
    room: room.number,
    roomType: room.type,
    guest: ['Julio Ramírez', 'María Torres', 'Luis Flores', 'Paola Castro', 'Renzo Vega', 'Ana Salas', 'Diego Núñez', 'Sofía Rojas', 'Carlos Mendoza', 'Valeria Lazo'][i % 10],
    doc: `4${(6500000 + i * 311).toString().slice(0, 7)}`,
    stayType: stay,
    checkIn: `${hour.toString().padStart(2, '0')}:${(i % 2) ? '30' : '00'}`,
    checkOut: `${(hour + (stay === '3 horas' ? 3 : stay === '6 horas' ? 6 : 12)).toString().padStart(2, '0')}:${(i % 2) ? '30' : '00'}`,
    total: price,
    paid,
    method: methods[i % 5],
    status,
    receptionist: receptionists[i % 4],
    date: `2026-06-${(17 - (i % 5)).toString().padStart(2, '0')}`,
    notes: i % 4 === 0 ? 'Cliente frecuente. Solicita habitación silenciosa.' : undefined,
  }
})

// --- Huéspedes -----------------------------------------------------------
export const GUESTS: Guest[] = Array.from({ length: 18 }, (_, i) => ({
  id: `g${i + 1}`,
  name: ['Julio Ramírez Soto', 'María Torres Vega', 'Luis Flores Díaz', 'Paola Castro Ruiz', 'Renzo Vega León', 'Ana Salas Mori', 'Diego Núñez Paz', 'Sofía Rojas Lara', 'Carlos Mendoza Ríos', 'Valeria Lazo Pinto', 'Bruno Quiroz Ase', 'Lucía Ponce Vela', 'Iván Salazar Cruz', 'Karen Ydrogo Vidal', 'Pedro Acuña Mejía', 'Rosa Huamán Lipa', 'Tomás Bravo Cano', 'Gina Ferro Solís'][i],
  doc: `4${(6500000 + i * 421).toString().slice(0, 7)}`,
  docType: (i % 6 === 0 ? 'CE' : i % 9 === 0 ? 'Pasaporte' : 'DNI') as Guest['docType'],
  birth: `19${70 + (i % 25)}-${((i % 12) + 1).toString().padStart(2, '0')}-${((i * 3 % 27) + 1).toString().padStart(2, '0')}`,
  nationality: i % 7 === 0 ? 'Venezolana' : i % 11 === 0 ? 'Colombiana' : 'Peruana',
  firstVisit: `2025-${((i % 12) + 1).toString().padStart(2, '0')}-12`,
  visits: 1 + (i % 9),
  lastRoom: ROOMS[i % 24].number,
  lastStay: stayTypes[i % 3],
  lastMethod: methods[i % 5],
}))

// --- Limpieza ------------------------------------------------------------
const cleaners = ['Rosa Maticorena', 'Juana Ccahua', 'Teresa Yupanqui', 'Bertha Loayza']
export const CLEANING: CleaningTask[] = ROOMS.filter(r => ['limpieza', 'ocupada'].includes(r.status)).slice(0, 9).map((r, i) => ({
  id: `cl${i + 1}`,
  room: r.number,
  floor: r.floor,
  status: (['Pendiente', 'En proceso', 'Limpia', 'Inspección requerida', 'Pendiente'][i % 5]) as CleaningTask['status'],
  assignee: cleaners[i % 4],
  requestedAt: ['Hace 5 min', 'Hace 20 min', 'Hace 1 h', 'Hace 12 min', 'Hace 35 min'][i % 5],
  priority: (['Alta', 'Media', 'Baja'][i % 3]) as CleaningTask['priority'],
  type: (['Salida', 'Rutina', 'Mantenimiento'][i % 3]) as CleaningTask['type'],
}))

export const cleaningStatusMeta: Record<CleaningTask['status'], { color: string; bg: string }> = {
  'Pendiente': { color: 'text-warning', bg: 'bg-warning/10' },
  'En proceso': { color: 'text-info', bg: 'bg-info/10' },
  'Limpia': { color: 'text-success', bg: 'bg-success/10' },
  'Inspección requerida': { color: 'text-danger', bg: 'bg-danger/10' },
}

// --- Caja ----------------------------------------------------------------
export const CASH: CashMovement[] = Array.from({ length: 22 }, (_, i) => {
  const isExpense = i % 6 === 5
  return {
    id: `cm${i + 1}`,
    time: `${(8 + Math.floor(i * 0.7)).toString().padStart(2, '0')}:${(i * 7 % 60).toString().padStart(2, '0')}`,
    concept: isExpense ? ['Compra de insumos', 'Pago lavandería', 'Recarga agua', 'Materiales limpieza'][i % 4] : `Estadía Hab. ${ROOMS[i % 24].number}`,
    room: isExpense ? undefined : ROOMS[i % 24].number,
    type: isExpense ? 'Gasto' : 'Ingreso',
    category: isExpense ? 'Operativo' : stayTypes[i % 3],
    method: methods[i % 5],
    amount: isExpense ? -(20 + (i % 5) * 15) : [35, 45, 90, 130, 60, 220][i % 6],
    shift: (['Mañana', 'Tarde', 'Noche'][i % 3]) as CashMovement['shift'],
    user: receptionists[i % 4],
  }
})

// --- Gastos --------------------------------------------------------------
export const EXPENSES: Expense[] = Array.from({ length: 14 }, (_, i) => ({
  id: `ex${i + 1}`,
  date: `2026-06-${(17 - (i % 6)).toString().padStart(2, '0')}`,
  concept: ['Detergente y desinfectante', 'Reparación de ducha', 'Recibo de luz', 'Pago a recepcionista', 'Sábanas nuevas', 'Mantenimiento aire acond.', 'Útiles de aseo', 'Agua embotellada'][i % 8],
  category: (['Limpieza', 'Mantenimiento', 'Servicios', 'Personal', 'Otros'][i % 5]) as Expense['category'],
  amount: [85, 220, 410, 1200, 350, 180, 60, 95][i % 8],
  method: methods[i % 5],
  user: i % 2 ? 'Carla Quispe' : 'Marco Díaz',
}))

// --- Auditoría -----------------------------------------------------------
export const AUDIT: AuditEvent[] = [
  { id: 'a1', time: '15:42', action: 'Reserva cancelada tras pago', detail: 'RSV-1051 · Hab. 304 · pago Yape S/130 registrado y luego cancelado', user: 'Marco Díaz', type: 'cancelacion', risk: 'critico' },
  { id: 'a2', time: '15:10', action: 'Habitación ocupada sin pago', detail: 'Hab. 201 marcada ocupada sin ingreso asociado en caja', user: 'Sistema', type: 'liberacion', risk: 'critico' },
  { id: 'a3', time: '14:55', action: 'Pago eliminado', detail: 'Se eliminó pago en efectivo de S/90 — Hab. 102', user: 'Jorge Ríos', type: 'pago', risk: 'sospechoso' },
  { id: 'a4', time: '14:30', action: 'Cambio de precio', detail: 'Tarifa noche Hab. 401 ajustada S/300 → S/180', user: 'Elena Soto', type: 'precio', risk: 'sospechoso' },
  { id: 'a5', time: '14:02', action: 'Reserva creada', detail: 'RSV-1063 · Hab. 205 · 3 horas · Yape S/45', user: 'Lucía Paredes', type: 'reserva', risk: 'normal' },
  { id: 'a6', time: '13:48', action: 'Pago registrado', detail: 'RSV-1062 · S/130 · Tarjeta', user: 'Lucía Paredes', type: 'pago', risk: 'normal' },
  { id: 'a7', time: '13:20', action: 'Limpieza marcada', detail: 'Hab. 103 marcada como limpia por Rosa Maticorena', user: 'Rosa Maticorena', type: 'limpieza', risk: 'normal' },
  { id: 'a8', time: '12:58', action: 'Habitación liberada', detail: 'Hab. 302 liberada y enviada a limpieza', user: 'Marco Díaz', type: 'liberacion', risk: 'normal' },
  { id: 'a9', time: '12:30', action: 'Reserva creada', detail: 'RSV-1060 · Hab. 106 · Noche completa · Efectivo S/120', user: 'Elena Soto', type: 'reserva', risk: 'normal' },
  { id: 'a10', time: '11:45', action: 'Check-in eliminado', detail: 'Check-in de Hab. 203 eliminado a los 4 min de creado', user: 'Jorge Ríos', type: 'cancelacion', risk: 'sospechoso' },
]

// --- Series para gráficos ------------------------------------------------
export const INCOME_WEEK = [
  { day: 'Lun', value: 1820 },
  { day: 'Mar', value: 2140 },
  { day: 'Mié', value: 1960 },
  { day: 'Jue', value: 2480 },
  { day: 'Vie', value: 3120 },
  { day: 'Sáb', value: 3880 },
  { day: 'Dom', value: 3460 },
]

export const OCCUPANCY_DAY = [
  { h: '00', value: 78 },
  { h: '03', value: 64 },
  { h: '06', value: 32 },
  { h: '09', value: 28 },
  { h: '12', value: 46 },
  { h: '15', value: 72 },
  { h: '18', value: 84 },
  { h: '21', value: 92 },
]

export const STAY_BREAKDOWN = [
  { label: '3 horas', value: 48, color: '#06B6D4' },
  { label: '6 horas', value: 31, color: '#8B5CF6' },
  { label: 'Noche completa', value: 21, color: '#10B981' },
]

export const PAYMENT_BREAKDOWN = [
  { label: 'Efectivo', value: 42, color: '#10B981' },
  { label: 'Yape', value: 28, color: '#8B5CF6' },
  { label: 'Plin', value: 14, color: '#06B6D4' },
  { label: 'Tarjeta', value: 12, color: '#3B82F6' },
  { label: 'Transferencia', value: 4, color: '#F59E0B' },
]

// --- Métricas dashboard --------------------------------------------------
export const DASH = {
  disponibles: ROOMS.filter(r => r.status === 'disponible').length,
  ocupadas: ROOMS.filter(r => r.status === 'ocupada').length,
  limpieza: ROOMS.filter(r => r.status === 'limpieza').length,
  reservadas: ROOMS.filter(r => r.status === 'reservada').length,
  fueraServicio: ROOMS.filter(r => r.status === 'fuera_servicio').length,
  reservasHoy: 14,
  ingresosDia: 2480,
  ingresosMes: 64200,
  ocupacion: Math.round((ROOMS.filter(r => r.status === 'ocupada').length / ROOMS.length) * 100),
}

// --- Voz: conversación simulada ------------------------------------------
export const VOICE_SUGGESTIONS = [
  '¿Cuántas habitaciones disponibles tengo?',
  'Mostrame los precios.',
  'Reservá la habitación 205 por 3 horas.',
  '¿Cuánto vendimos hoy?',
  '¿Qué habitaciones están limpias?',
]

export const VOICE_REPLIES: Record<string, { reply: string; actions?: string[] }> = {
  '¿Cuántas habitaciones disponibles tengo?': {
    reply: `Ahora mismo tienes ${ROOMS.filter(r => r.status === 'disponible').length} habitaciones disponibles, ${ROOMS.filter(r => r.status === 'ocupada').length} ocupadas y ${ROOMS.filter(r => r.status === 'limpieza').length} en limpieza.`,
    actions: ['Ver mapa de habitaciones', 'Crear reserva'],
  },
  'Mostrame los precios.': {
    reply: 'Las tarifas vigentes van desde S/35 por 3 horas (Simple) hasta S/300 por noche en habitaciones VIP. ¿Quieres ver el detalle por tipo?',
    actions: ['Ver tarifas', 'Editar precios'],
  },
  'Reservá la habitación 205 por 3 horas.': {
    reply: 'Listo. Preparé una reserva para la Hab. 205 (Suite) por 3 horas a S/60. Solo falta confirmar los datos del huésped.',
    actions: ['Confirmar reserva', 'Cambiar habitación'],
  },
  '¿Cuánto vendimos hoy?': {
    reply: `Hoy llevas S/${DASH.ingresosDia.toLocaleString('es-PE')} en ingresos: 64% efectivo y 36% digital. El turno noche es el más fuerte.`,
    actions: ['Ver caja del día', 'Ver reporte'],
  },
  '¿Qué habitaciones están limpias?': {
    reply: `Tienes ${ROOMS.filter(r => r.status === 'disponible').length} habitaciones limpias y listas. Las más recientes: ${ROOMS.filter(r => r.status === 'disponible').slice(0, 3).map(r => r.number).join(', ')}.`,
    actions: ['Ver mapa', 'Registrar limpieza'],
  },
}

// --- Google Sheets sync mock ---------------------------------------------
export const SHEETS_ROWS = RESERVATIONS.slice(0, 12).map((r, i) => ({
  code: r.code,
  room: r.room,
  guest: r.guest,
  stay: r.stayType,
  total: r.total,
  method: r.method,
  status: (['Sincronizado', 'Sincronizado', 'Pendiente', 'Sincronizado', 'Error', 'Sincronizado'][i % 6]) as 'Sincronizado' | 'Pendiente' | 'Error',
}))

export function money(n: number) {
  return `S/ ${Math.abs(n).toLocaleString('es-PE', { minimumFractionDigits: 0 })}`
}
