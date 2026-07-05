// ─── Storage keys ───────────────────────────────────────────────────────────
const SECTIONS_KEY = 'planner_sections_v1'
const DATES_KEY = 'planner_dates_v1'
const TITLE_KEY = 'planner_title'

// ─── Default plan template ──────────────────────────────────────────────────
const DEFAULT_SECTIONS = [
  {
    id: 'sec_morning',
    title: 'Morning routine',
    icon: 'ti-sun',
    color: '#FBEEDD',
    iconColor: '#B5651D',
    time: 'Start of day',
    items: [
      { id: 'i1', name: 'Wake up & get ready', t: '' },
      { id: 'i2', name: 'Stretch or light exercise', t: '' },
      { id: 'i3', name: 'Eat breakfast', t: '' },
      { id: 'i4', name: "Review today's plan", t: '' },
    ],
  },
  {
    id: 'sec_focus',
    title: 'Focus work',
    icon: 'ti-target',
    color: '#E4EEEA',
    iconColor: '#2F6F5E',
    time: 'Main hours',
    items: [
      { id: 'i5', name: 'Deep work session', t: '', badge: true },
      { id: 'i6', name: 'Learning / skill-building', t: '' },
      { id: 'i7', name: 'Check messages & follow-ups', t: '' },
    ],
  },
  {
    id: 'sec_evening',
    title: 'Evening wind-down',
    icon: 'ti-moon',
    color: '#E9E8F3',
    iconColor: '#4B4E8C',
    time: 'End of day',
    items: [
      { id: 'i8', name: 'Dinner & decompress', t: '' },
      { id: 'i9', name: 'Personal project time', t: '', badge: true },
      { id: 'i10', name: 'Read or unwind', t: '' },
      { id: 'i11', name: 'Plan tomorrow', t: '' },
      { id: 'i12', name: 'Lights out', t: '' },
    ],
  },
  {
    id: 'sec_weekly',
    title: 'Weekly focus',
    icon: 'ti-calendar-event',
    color: '#F4E7E5',
    iconColor: '#9C4A3F',
    time: 'Pick a day',
    items: [
      { id: 'i13', name: 'Weekly review', t: 'Sunday' },
      { id: 'i14', name: "Plan next week's tasks", t: 'Sunday' },
      { id: 'i15', name: 'Self-care time', t: 'Weekend' },
      { id: 'i16', name: 'Try something new', t: 'Weekend' },
    ],
  },
]

function cloneDefaults() {
  return JSON.parse(JSON.stringify(DEFAULT_SECTIONS))
}

// Small helper so every localStorage call-site doesn't repeat try/catch boilerplate.
function safeGet(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw != null ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function safeSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // storage unavailable (private mode, quota, etc.) — fail silently
  }
}

export function loadSections() {
  return safeGet(SECTIONS_KEY, null) ?? cloneDefaults()
}

export function saveSections(sections) {
  safeSet(SECTIONS_KEY, sections)
}

export function allItems(sections) {
  return sections.flatMap(s => s.items)
}

let uidCounter = 0
export function uid(prefix) {
  uidCounter += 1
  return `${prefix}_${Date.now().toString(36)}${uidCounter}`
}

// ─── Date helpers ───────────────────────────────────────────────────────────
export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export function getWeekStart(baseDate, weekOffset = 0) {
  const d = new Date(baseDate)
  const day = d.getDay() === 0 ? 6 : d.getDay() - 1
  d.setDate(d.getDate() - day + weekOffset * 7)
  d.setHours(0, 0, 0, 0)
  return d
}

export function getDayDate(weekStart, dayIdx) {
  const d = new Date(weekStart)
  d.setDate(d.getDate() + dayIdx)
  return d
}

// ─── Weekly completion state ────────────────────────────────────────────────
export function stateKey(weekStart) {
  return `planner_state_${weekStart.toISOString().slice(0, 10)}`
}

export function loadState(weekStart) {
  return safeGet(stateKey(weekStart), {})
}

export function saveState(weekStart, state) {
  safeSet(stateKey(weekStart), state)
}

// ─── Important dates (birthdays, deadlines, anything worth a countdown) ─────
export function loadDates() {
  return safeGet(DATES_KEY, [])
}

export function saveDates(dates) {
  safeSet(DATES_KEY, dates)
}

// Finds the soonest upcoming date, rolling anything already passed this
// year forward to next year (so birthdays etc. repeat automatically).
export function nextUpcoming(dates) {
  if (!dates.length) return null
  const now = new Date()
  now.setHours(0, 0, 0, 0)

  let best = null
  for (const d of dates) {
    const target = new Date(d.date)
    const thisYear = new Date(now.getFullYear(), target.getMonth(), target.getDate())
    const candidate = thisYear >= now ? thisYear : new Date(now.getFullYear() + 1, target.getMonth(), target.getDate())
    const diffDays = Math.round((candidate - now) / 86400000)
    if (!best || diffDays < best.diffDays) best = { ...d, diffDays }
  }
  return best
}

export function loadTitle() {
  try {
    return localStorage.getItem(TITLE_KEY) || 'My weekly planner'
  } catch {
    return 'My weekly planner'
  }
}

export function saveTitle(title) {
  try {
    localStorage.setItem(TITLE_KEY, title)
  } catch {
    // storage unavailable
  }
}