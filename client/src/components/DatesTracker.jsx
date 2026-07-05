import { useState, useMemo } from 'react'
import { nextUpcoming } from '../planner'

export default function DatesTracker({ dates, onAdd, onEdit, onRemove }) {
  const [open, setOpen] = useState(false)
  const [label, setLabel] = useState('')
  const [date, setDate] = useState('')
  const [emoji, setEmoji] = useState('🎉')
  const [notes, setNotes] = useState('')

  const [editingId, setEditingId] = useState(null)
  const [editDraft, setEditDraft] = useState(null)

  const upcoming = useMemo(() => nextUpcoming(dates), [dates])

  function submit(e) {
    e.preventDefault()
    if (!label.trim() || !date) return
    onAdd({ label: label.trim(), date, emoji: emoji.trim() || '🎉', notes: notes.trim() })
    setLabel('')
    setDate('')
    setNotes('')
  }

  function startEdit(d) {
    setEditingId(d.id)
    setEditDraft({ label: d.label, date: d.date, emoji: d.emoji, notes: d.notes || '' })
  }

  function saveEdit(id) {
    if (!editDraft.label.trim() || !editDraft.date) return
    onEdit(id, {
      label: editDraft.label.trim(),
      date: editDraft.date,
      emoji: editDraft.emoji.trim() || '🎉',
      notes: editDraft.notes.trim(),
    })
    setEditingId(null)
    setEditDraft(null)
  }

  function cancelEdit() {
    setEditingId(null)
    setEditDraft(null)
  }

  return (
    <div className="dates-tracker">
      <button className="dates-summary" onClick={() => setOpen(o => !o)} aria-expanded={open}>
        <i className="ti ti-calendar-event" aria-hidden="true" style={{ fontSize: 20, color: '#9C4A3F' }} />
        <div className="dates-summary-text">
          {upcoming ? (
            <>
              <p className="dates-title">{upcoming.emoji} {upcoming.label}</p>
              <p className="dates-sub">
                {upcoming.diffDays === 0 ? 'Today!' : `${upcoming.diffDays} day${upcoming.diffDays === 1 ? '' : 's'} away`}
              </p>
            </>
          ) : (
            <>
              <p className="dates-title">No important dates yet</p>
              <p className="dates-sub">Add a birthday, deadline, or anything worth a countdown</p>
            </>
          )}
        </div>
        <i className={`ti ti-chevron-down dates-chevron${open ? ' open' : ''}`} aria-hidden="true" />
      </button>

      {open && (
        <div className="dates-panel">
          {dates.length > 0 && (
            <ul className="dates-list">
              {dates.map(d => (
                <li key={d.id} className="dates-item">
                  {editingId === d.id ? (
                    <div className="dates-edit-form">
                      <div className="dates-fields">
                        <input
                          value={editDraft.emoji}
                          onChange={e => setEditDraft(v => ({ ...v, emoji: e.target.value }))}
                          maxLength={2}
                          className="dates-emoji-input"
                          aria-label="Emoji"
                        />
                        <input
                          value={editDraft.label}
                          onChange={e => setEditDraft(v => ({ ...v, label: e.target.value }))}
                          placeholder="Label"
                          className="dates-label-input"
                          aria-label="Label"
                        />
                        <input
                          type="date"
                          value={editDraft.date}
                          onChange={e => setEditDraft(v => ({ ...v, date: e.target.value }))}
                          className="dates-date-input"
                          aria-label="Date"
                        />
                      </div>
                      <textarea
                        value={editDraft.notes}
                        onChange={e => setEditDraft(v => ({ ...v, notes: e.target.value }))}
                        placeholder="Notes (optional)"
                        className="dates-notes-input"
                        rows={2}
                      />
                      <div className="dates-edit-actions">
                        <button type="button" className="cancel-btn" onClick={cancelEdit}>Cancel</button>
                        <button type="button" className="save-btn" onClick={() => saveEdit(d.id)}>Save</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="dates-item-row">
                        <span className="dates-item-text">{d.emoji} {d.label} — {d.date}</span>
                        <div className="dates-item-actions">
                          <button className="dates-edit" onClick={() => startEdit(d)} aria-label={`Edit ${d.label}`}>
                            <i className="ti ti-pencil" aria-hidden="true" />
                          </button>
                          <button className="dates-remove" onClick={() => onRemove(d.id)} aria-label={`Remove ${d.label}`}>
                            <i className="ti ti-x" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                      {d.notes && <p className="dates-item-notes">{d.notes}</p>}
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}

          <form className="dates-form" onSubmit={submit}>
            <div className="dates-fields">
              <input
                value={emoji}
                onChange={e => setEmoji(e.target.value)}
                maxLength={2}
                className="dates-emoji-input"
                aria-label="Emoji"
              />
              <input
                value={label}
                onChange={e => setLabel(e.target.value)}
                placeholder="Label, e.g. Mom's birthday"
                className="dates-label-input"
                aria-label="Label"
              />
              <input
                type="date"
                value={date}
                onChange={e => setDate(e.target.value)}
                className="dates-date-input"
                aria-label="Date"
              />
            </div>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              placeholder="Notes (optional) — anything worth remembering"
              className="dates-notes-input"
              rows={2}
            />
            <button type="submit" className="dates-add-btn">Add date</button>
          </form>
        </div>
      )}
    </div>
  )
}