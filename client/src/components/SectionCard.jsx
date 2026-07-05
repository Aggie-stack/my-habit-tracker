import { useState, useMemo } from 'react'

export default function SectionCard({
  section, selectedDay, state, onToggle,
  onAddItem, onRemoveItem, onEditItem, onRenameSection, onRemoveSection,
}) {
  const { id, title, icon, color, iconColor, time, items } = section

  const { doneCount, pct } = useMemo(() => {
    const done = items.filter(h => state[`${selectedDay}_${h.id}`]).length
    return { doneCount: done, pct: items.length ? Math.round((done / items.length) * 100) : 0 }
  }, [items, state, selectedDay])

  const [editingTitle, setEditingTitle] = useState(false)
  const [titleDraft, setTitleDraft] = useState(title)
  const [addingItem, setAddingItem] = useState(false)
  const [itemDraft, setItemDraft] = useState('')
  const [editingItemId, setEditingItemId] = useState(null)
  const [itemEditDraft, setItemEditDraft] = useState('')

  function saveTitle() {
    setEditingTitle(false)
    const trimmed = titleDraft.trim()
    if (trimmed && trimmed !== title) onRenameSection(id, trimmed)
    else setTitleDraft(title)
  }

  function submitItem(e) {
    e.preventDefault()
    const trimmed = itemDraft.trim()
    if (!trimmed) { setAddingItem(false); return }
    onAddItem(id, trimmed)
    setItemDraft('')
    setAddingItem(false)
  }

  function startEditItem(habit) {
    setEditingItemId(habit.id)
    setItemEditDraft(habit.name)
  }

  function saveEditItem(itemId) {
    const trimmed = itemEditDraft.trim()
    if (trimmed) onEditItem(id, itemId, { name: trimmed })
    setEditingItemId(null)
  }

  return (
    <div className="section-card">
      <div className="section-header">
        <div className="section-icon" style={{ background: color }}>
          <i className={`ti ${icon}`} aria-hidden="true" style={{ fontSize: 16, color: iconColor }} />
        </div>

        {editingTitle ? (
          <input
            className="section-title-input"
            value={titleDraft}
            autoFocus
            onChange={e => setTitleDraft(e.target.value)}
            onBlur={saveTitle}
            onKeyDown={e => {
              if (e.key === 'Enter') saveTitle()
              if (e.key === 'Escape') { setTitleDraft(title); setEditingTitle(false) }
            }}
          />
        ) : (
          <h2 className="section-title" onClick={() => setEditingTitle(true)} title="Click to rename">{title}</h2>
        )}

        {time && <span className="section-time">{time}</span>}

        <button className="section-edit" onClick={() => setEditingTitle(true)} aria-label={`Rename ${title} section`}>
          <i className="ti ti-pencil" aria-hidden="true" />
        </button>
        <button className="section-remove" onClick={() => onRemoveSection(id)} aria-label={`Delete ${title} section`}>
          <i className="ti ti-trash" aria-hidden="true" />
        </button>
      </div>

      <ul className="habit-list" role="list">
        {items.map(habit => {
          const done = !!state[`${selectedDay}_${habit.id}`]
          const isEditing = editingItemId === habit.id
          return (
            <li key={habit.id} className="habit-row">
              <button
                className={`check-btn${done ? ' done' : ''}`}
                aria-label={`${done ? 'Uncheck' : 'Check'} ${habit.name}`}
                onClick={() => onToggle(habit.id)}
              >
                {done && <i className="ti ti-check" aria-hidden="true" style={{ fontSize: 13 }} />}
              </button>

              {isEditing ? (
                <input
                  className="item-edit-input"
                  value={itemEditDraft}
                  autoFocus
                  onChange={e => setItemEditDraft(e.target.value)}
                  onBlur={() => saveEditItem(habit.id)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') saveEditItem(habit.id)
                    if (e.key === 'Escape') setEditingItemId(null)
                  }}
                />
              ) : (
                <span className={`habit-name${done ? ' done' : ''}`} onClick={() => onToggle(habit.id)}>
                  {habit.name}
                  {habit.badge && <span className="priority-badge">★ priority</span>}
                </span>
              )}

              {habit.t && !isEditing && <span className="habit-time">{habit.t}</span>}

              {!isEditing && (
                <button className="item-edit" onClick={() => startEditItem(habit)} aria-label={`Edit ${habit.name}`}>
                  <i className="ti ti-pencil" aria-hidden="true" />
                </button>
              )}
              <button className="item-remove" onClick={() => onRemoveItem(id, habit.id)} aria-label={`Delete ${habit.name}`}>
                <i className="ti ti-x" aria-hidden="true" />
              </button>
            </li>
          )
        })}

        {items.length === 0 && (
          <li className="empty-hint">No tasks here yet — add your first one below.</li>
        )}
      </ul>

      {addingItem ? (
        <form className="add-item-form" onSubmit={submitItem}>
          <input
            autoFocus
            value={itemDraft}
            onChange={e => setItemDraft(e.target.value)}
            placeholder="New task…"
            onBlur={() => { if (!itemDraft.trim()) setAddingItem(false) }}
          />
          <button type="submit">Add</button>
        </form>
      ) : (
        <button className="add-item-btn" onClick={() => setAddingItem(true)}>
          <i className="ti ti-plus" aria-hidden="true" /> Add task
        </button>
      )}

      {items.length > 0 && (
        <div className="progress-bar-wrap">
          <div className="progress-label">
            <span>{title} progress</span>
            <span>{doneCount}/{items.length}</span>
          </div>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      )}
    </div>
  )
}