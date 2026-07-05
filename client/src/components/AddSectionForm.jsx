import { useState } from 'react'

const ICON_CHOICES = [
  { icon: 'ti-sun', color: '#FBEEDD', iconColor: '#B5651D' },
  { icon: 'ti-target', color: '#E4EEEA', iconColor: '#2F6F5E' },
  { icon: 'ti-moon', color: '#E9E8F3', iconColor: '#4B4E8C' },
  { icon: 'ti-calendar-event', color: '#F4E7E5', iconColor: '#9C4A3F' },
  { icon: 'ti-heart', color: '#FCE9EE', iconColor: '#B5457A' },
  { icon: 'ti-book', color: '#E7EEF7', iconColor: '#2E5C8A' },
]

export default function AddSectionForm({ onAdd }) {
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState('')
  const [choice, setChoice] = useState(0)

  function submit(e) {
    e.preventDefault()
    const trimmed = title.trim()
    if (!trimmed) return
    onAdd({ title: trimmed, ...ICON_CHOICES[choice] })
    setTitle('')
    setChoice(0)
    setOpen(false)
  }

  if (!open) {
    return (
      <button className="add-section-btn" onClick={() => setOpen(true)}>
        <i className="ti ti-plus" aria-hidden="true" /> Add section
      </button>
    )
  }

  return (
    <form className="add-section-form" onSubmit={submit}>
      <input
        autoFocus
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Section name, e.g. Family time"
      />
      <div className="icon-choices">
        {ICON_CHOICES.map((c, i) => (
          <button
            type="button"
            key={c.icon}
            className={`icon-choice${i === choice ? ' selected' : ''}`}
            style={{ background: c.color }}
            onClick={() => setChoice(i)}
            aria-label={c.icon}
            aria-pressed={i === choice}
          >
            <i className={`ti ${c.icon}`} style={{ color: c.iconColor }} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className="add-section-actions">
        <button type="button" className="cancel-btn" onClick={() => setOpen(false)}>Cancel</button>
        <button type="submit" className="save-btn">Create section</button>
      </div>
    </form>
  )
}