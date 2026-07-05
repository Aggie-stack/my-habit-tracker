import { DAYS, MONTHS, allItems, getDayDate, getWeekStart } from '../planner'

export default function DayTabs({ today, weekOffset, selectedDay, sections, state, onSelect }) {
  const weekStart = getWeekStart(today, weekOffset)
  const items = allItems(sections)

  return (
    <div className="day-tabs">
      {DAYS.map((d, i) => {
        const date = getDayDate(weekStart, i)
        const done = items.filter(h => state[`${i}_${h.id}`]).length
        const isActive = i === selectedDay
        const hasAny = done > 0

        return (
          <button
            key={d}
            className={`day-tab${isActive ? ' active' : ''}${hasAny ? ' has-complete' : ''}`}
            onClick={() => onSelect(i)}
            aria-label={`${d} ${date.getDate()} ${MONTHS[date.getMonth()]}`}
            aria-pressed={isActive}
          >
            <span className="day-name">{d}</span>
            <span className="day-date">{date.getDate()} {MONTHS[date.getMonth()]}</span>
            {hasAny && <span className="day-dot" aria-hidden="true" />}
          </button>
        )
      })}
    </div>
  )
}