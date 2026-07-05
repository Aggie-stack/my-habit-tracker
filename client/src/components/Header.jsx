import { useState } from 'react'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

export default function Header({ planTitle, onRenameTitle }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(planTitle)

  const now = new Date()
  const dateLabel = `${DAY_NAMES[now.getDay()]}, ${MONTHS[now.getMonth()]} ${now.getDate()}`

  function save() {
    setEditing(false)
    const trimmed = draft.trim()
    if (trimmed) onRenameTitle(trimmed)
    else setDraft(planTitle)
  }

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <div className="brand">
          <span className="brand-dot" aria-hidden="true" />
          {editing ? (
            <input
              className="title-input"
              value={draft}
              autoFocus
              onChange={e => setDraft(e.target.value)}
              onBlur={save}
              onKeyDown={e => {
                if (e.key === 'Enter') save()
                if (e.key === 'Escape') { setDraft(planTitle); setEditing(false) }
              }}
            />
          ) : (
            <h1 onClick={() => setEditing(true)} title="Click to rename">{planTitle}</h1>
          )}
        </div>

        <p className="header-tagline">Plan your week, tick off what's done, keep sight of what matters.</p>

        <span className="header-date">{dateLabel}</span>
      </div>
    </header>
  )
}