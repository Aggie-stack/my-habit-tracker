import { useState, useEffect, useCallback, useMemo } from 'react'
import './App.css'
import Header from './components/Header'
import DatesTracker from './components/DatesTracker'
import WeekNav from './components/WeekNav'
import DayTabs from './components/DayTabs'
import SectionCard from './components/SectionCard'
import AddSectionForm from './components/AddSectionForm'
import StatsGrid from './components/StatsGrid'
import {
  loadSections, saveSections, uid,
  getWeekStart, loadState, saveState,
  loadDates, saveDates, loadTitle, saveTitle,
} from './planner'

const today = new Date()

export default function App() {
  const [sections, setSections] = useState(loadSections)
  const [weekOffset, setWeekOffset] = useState(0)
  const [selectedDay, setSelectedDay] = useState(() => {
    const d = today.getDay()
    return d === 0 ? 6 : d - 1
  })
  const [dates, setDates] = useState(loadDates)
  const [planTitle, setPlanTitle] = useState(loadTitle)

  const weekStart = useMemo(() => getWeekStart(today, weekOffset), [weekOffset])
  const [state, setState] = useState(() => loadState(weekStart))

  // Reload the checklist state whenever the visible week changes (persisting
  // the previous week's state happens in the effect below, keyed off `state`).
  useEffect(() => { setState(loadState(weekStart)) }, [weekStart])
  useEffect(() => { saveState(weekStart, state) }, [state, weekStart])
  useEffect(() => { saveSections(sections) }, [sections])
  useEffect(() => { saveDates(dates) }, [dates])
  useEffect(() => { saveTitle(planTitle) }, [planTitle])

  const toggle = useCallback((itemId) => {
    setState(prev => ({ ...prev, [`${selectedDay}_${itemId}`]: !prev[`${selectedDay}_${itemId}`] }))
  }, [selectedDay])

  const addItem = useCallback((sectionId, name) => {
    setSections(prev => prev.map(s =>
      s.id === sectionId ? { ...s, items: [...s.items, { id: uid('item'), name, t: '' }] } : s
    ))
  }, [])

  const editItem = useCallback((sectionId, itemId, updates) => {
    setSections(prev => prev.map(s =>
      s.id === sectionId
        ? { ...s, items: s.items.map(i => (i.id === itemId ? { ...i, ...updates } : i)) }
        : s
    ))
  }, [])

  const removeItem = useCallback((sectionId, itemId) => {
    setSections(prev => prev.map(s =>
      s.id === sectionId ? { ...s, items: s.items.filter(i => i.id !== itemId) } : s
    ))
  }, [])

  const renameSection = useCallback((sectionId, title) => {
    setSections(prev => prev.map(s => (s.id === sectionId ? { ...s, title } : s)))
  }, [])

  const removeSection = useCallback((sectionId) => {
    if (!window.confirm('Delete this section and all its tasks?')) return
    setSections(prev => prev.filter(s => s.id !== sectionId))
  }, [])

  const addSection = useCallback(({ title, icon, color, iconColor }) => {
    setSections(prev => [...prev, { id: uid('sec'), title, icon, color, iconColor, time: '', items: [] }])
  }, [])

  const addDate = useCallback((d) => {
    setDates(prev => [...prev, { id: uid('date'), ...d }])
  }, [])

  const editDate = useCallback((id, updates) => {
    setDates(prev => prev.map(d => (d.id === id ? { ...d, ...updates } : d)))
  }, [])

  const removeDate = useCallback((id) => {
    setDates(prev => prev.filter(d => d.id !== id))
  }, [])

  return (
    <div className="site">
      <div className="binder-edge" aria-hidden="true" />

      <Header planTitle={planTitle} onRenameTitle={setPlanTitle} />

      <div className="layout">
        <aside className="sidebar">
          <DatesTracker dates={dates} onAdd={addDate} onEdit={editDate} onRemove={removeDate} />

          <div className="sidebar-card">
            <WeekNav
              today={today}
              weekOffset={weekOffset}
              onPrev={() => setWeekOffset(o => o - 1)}
              onNext={() => setWeekOffset(o => o + 1)}
            />
            <DayTabs
              today={today}
              weekOffset={weekOffset}
              selectedDay={selectedDay}
              sections={sections}
              state={state}
              onSelect={setSelectedDay}
            />
          </div>

          <StatsGrid sections={sections} state={state} selectedDay={selectedDay} />
        </aside>

        <main className="main-content">
          <div className="sections-grid">
            {sections.map(section => (
              <SectionCard
                key={section.id}
                section={section}
                selectedDay={selectedDay}
                state={state}
                onToggle={toggle}
                onAddItem={addItem}
                onEditItem={editItem}
                onRemoveItem={removeItem}
                onRenameSection={renameSection}
                onRemoveSection={removeSection}
              />
            ))}
            <AddSectionForm onAdd={addSection} />
          </div>
        </main>
      </div>
    </div>
  )
}