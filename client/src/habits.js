// ─── Habit definitions ───────────────────────────────────────────────────────

export const HABITS = [
  {
    section: 'Morning routine',
    icon: 'ti-sun',
    color: '#FAEEDA',
    iconColor: '#B07D1A',
    time: '6:00 – 8:15 am',
    items: [
      { id: 'h1', name: 'Wake up & make bed', t: '6:00 am' },
      { id: 'h2', name: 'Skincare + freshen up', t: '6:10 am' },
      { id: 'h3', name: 'Quick workout / stretch (15 min)', t: '6:30 am' },
      { id: 'h4', name: 'Healthy breakfast', t: '6:50 am' },
      { id: 'h5', name: 'Review goals & to-do list', t: '7:30 am' },
      { id: 'h6', name: 'Leave home at 8:30 am sharp 🚪', t: '8:30 am' },
    ],
  },
  {
    section: 'Side hustle',
    icon: 'ti-code',
    color: '#EEEDFE',
    iconColor: '#534AB7',
    time: 'Lunch + commute',
    items: [
      { id: 's1', name: '30 min learning (course / tutorial)', t: 'Lunch' },
      { id: 's2', name: 'Work on portfolio / project', t: 'Flexible', badge: true },
      { id: 's3', name: 'Apply to 1 freelance gig or client', t: 'Flexible', badge: true },
      { id: 's4', name: 'LinkedIn / social media post', t: 'Flexible', badge: true },
      { id: 's5', name: 'Reply to client messages', t: 'As needed' },
    ],
  },
  {
    section: 'Evening wind-down',
    icon: 'ti-moon',
    color: '#E1F5EE',
    iconColor: '#0F6E56',
    time: '9:00 pm – bed',
    items: [
      { id: 'e1', name: 'Home by 9:00 pm 🏠', t: '9:00 pm' },
      { id: 'e2', name: 'Dinner + decompress', t: '9:15 pm' },
      { id: 'e3', name: 'Side hustle deep work (1–2 hrs)', t: '9:45 pm', badge: true },
      { id: 'e4', name: 'Read / learn something new (30 min)', t: '11:30 pm' },
      { id: 'e5', name: 'Evening skincare + prep clothes', t: '11:30 pm' },
      { id: 'e6', name: 'Reflect & journal (5 min)', t: '11:50 pm' },
      { id: 'e7', name: 'Lights out — sleep 7–8 hrs 😴', t: '12:00 am' },
    ],
  },
  {
    section: 'Weekly focus',
    icon: 'ti-target',
    color: '#FAECE7',
    iconColor: '#993C1D',
    time: 'Pick your day',
    items: [
      { id: 'w1', name: 'Weekly income / budget review', t: 'Sunday' },
      { id: 'w2', name: 'Plan next week\'s hustle tasks', t: 'Sunday' },
      { id: 'w3', name: 'Self-care day (relax, do nothing)', t: 'Weekend' },
      { id: 'w4', name: 'Upskill session (new tech / tool)', t: 'Weekend' },
    ],
  },
]

export const ALL_ITEMS = HABITS.flatMap(s => s.items)

// ─── Date helpers ─────────────────────────────────────────────────────────────

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
export const BIRTHDAY = new Date(2026, 9, 1) // 1 Oct 2026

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

export function bdayCountdown() {
  const now = new Date()
  const diff = BIRTHDAY - now
  if (diff <= 0) return { days: 0, done: true }
  return { days: Math.ceil(diff / (1000 * 60 * 60 * 24)), done: false }
}

// ─── localStorage helpers ─────────────────────────────────────────────────────

export function stateKey(weekStart) {
  return `ht_${weekStart.toISOString().slice(0, 10)}`
}

export function loadState(weekStart) {
  try {
    return JSON.parse(localStorage.getItem(stateKey(weekStart))) || {}
  } catch {
    return {}
  }
}

export function saveState(weekStart, state) {
  try {
    localStorage.setItem(stateKey(weekStart), JSON.stringify(state))
  } catch {
    // storage unavailable
  }
}
