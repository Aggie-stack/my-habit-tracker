import { useMemo } from 'react'
import { allItems } from '../planner'

function countDayHabits(items, state, dayIdx) {
  const done = items.filter(h => state[`${dayIdx}_${h.id}`]).length
  return { done, total: items.length || 1 }
}

export default function StatsGrid({ sections, state, selectedDay }) {
  const items = useMemo(() => allItems(sections), [sections])
  const priorityItems = useMemo(() => sections.flatMap(s => s.items.filter(h => h.badge)), [sections])

  const stats = useMemo(() => {
    const { done: doneToday, total } = countDayHabits(items, state, selectedDay)
    const pct = Math.round((doneToday / total) * 100)

    let streak = 0
    for (let i = selectedDay; i >= 0; i--) {
      const { done, total } = countDayHabits(items, state, i)
      if (done / total >= 0.5) streak++
      else break
    }

    let weekDone = 0
    for (let i = 0; i < 7; i++) {
      const { done, total } = countDayHabits(items, state, i)
      if (done / total >= 0.5) weekDone++
    }

    const priorityDone = priorityItems.filter(h => state[`${selectedDay}_${h.id}`]).length

    return [
      { label: "Today's completion", value: `${pct}%`, sub: `${doneToday} of ${items.length} tasks` },
      { label: 'Day streak', value: `${streak} 🔥`, sub: '50%+ tasks done' },
      { label: 'Week days hit', value: `${weekDone}/7`, sub: 'This week' },
      { label: 'Priority tasks', value: priorityItems.length ? `${priorityDone}/${priorityItems.length}` : '—', sub: '★ marked important' },
    ]
  }, [items, priorityItems, state, selectedDay])

  return (
    <div className="stats-grid">
      {stats.map(s => (
        <div key={s.label} className="stat-card">
          <p className="stat-label">{s.label}</p>
          <p className="stat-val">{s.value}</p>
          <p className="stat-sub">{s.sub}</p>
        </div>
      ))}
    </div>
  )
}