import { bdayCountdown } from '../habits'

export default function BirthdayBar() {
  const { days, done } = bdayCountdown()

  return (
    <div className="birthday-bar">
      <i className="ti ti-sparkles" aria-hidden="true" style={{ fontSize: 22, color: '#534AB7' }} />
      <div>
        <p className="birthday-title">🎂 Turning 25 soon!</p>
        <p className="birthday-sub">
          {done
            ? 'You made it! Happy birthday! 🎉'
            : `${days} days until your 25th birthday — keep building! 💜`}
        </p>
      </div>
    </div>
  )
}
