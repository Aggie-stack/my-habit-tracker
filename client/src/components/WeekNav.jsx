import { MONTHS, getWeekStart } from '../planner'

export default function WeekNav({ today, weekOffset, onPrev, onNext }) {
  const start = getWeekStart(today, weekOffset)
  const end = new Date(start)
  end.setDate(end.getDate() + 6)

  const label = `${start.getDate()} ${MONTHS[start.getMonth()]} – ${end.getDate()} ${MONTHS[end.getMonth()]} ${end.getFullYear()}`

  return (
    <div className="week-nav">
      <button onClick={onPrev} aria-label="Previous week">
        <i className="ti ti-chevron-left" aria-hidden="true" /> Prev
      </button>
      <span className="week-label">{label}</span>
      <button onClick={onNext} aria-label="Next week">
        Next <i className="ti ti-chevron-right" aria-hidden="true" />
      </button>
    </div>
  )
}