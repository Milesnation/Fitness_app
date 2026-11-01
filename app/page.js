'use client'

import { useEffect, useMemo, useState } from 'react'

const initialHabits = [
  { id: 'water', icon: '💧', name: 'Drink water', detail: '8 glasses', color: 'blue', days: [true, true, true, false, false, false, false] },
  { id: 'move', icon: '↗', name: 'Move your body', detail: '30 minutes', color: 'orange', days: [true, true, false, false, false, false, false] },
  { id: 'read', icon: '⌁', name: 'Read', detail: '10 pages', color: 'purple', days: [true, false, false, false, false, false, false] }
]
const dayNames = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
const fullDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

export default function Home() {
  const [habits, setHabits] = useState(initialHabits)
  const [loaded, setLoaded] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [newHabit, setNewHabit] = useState('')
  const [today, setToday] = useState(0)
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const saved = localStorage.getItem('habitly-habits')
    if (saved) setHabits(JSON.parse(saved))
    const savedTheme = localStorage.getItem('habitly-theme')
    const preferredTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    setTheme(savedTheme || preferredTheme)
    setToday((new Date().getDay() + 6) % 7)
    setLoaded(true)
  }, [])
  useEffect(() => { if (loaded) localStorage.setItem('habitly-habits', JSON.stringify(habits)) }, [habits, loaded])
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    if (loaded) localStorage.setItem('habitly-theme', theme)
  }, [theme, loaded])

  const completed = habits.filter(h => h.days[today]).length
  const progress = habits.length ? Math.round((completed / habits.length) * 100) : 0
  const totalThisWeek = useMemo(() => habits.reduce((n, h) => n + h.days.filter(Boolean).length, 0), [habits])

  function toggleHabit(id, day = today) {
    setHabits(items => items.map(h => h.id === id ? { ...h, days: h.days.map((done, i) => i === day ? !done : done) } : h))
  }
  function addHabit(e) {
    e.preventDefault()
    const name = newHabit.trim()
    if (!name) return
    setHabits(items => [...items, { id: crypto.randomUUID(), icon: '✦', name, detail: 'Daily', color: 'green', days: Array(7).fill(false) }])
    setNewHabit(''); setShowForm(false)
  }
  function deleteHabit(id) { setHabits(items => items.filter(h => h.id !== id)) }
  function toggleTheme() { setTheme(current => current === 'dark' ? 'light' : 'dark') }

  return (
    <main>
      <nav>
        <div className="brand"><span className="brand-mark">h</span>habitly</div>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            <span aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
          </button>
          <button className="avatar" aria-label="Profile">M</button>
        </div>
      </nav>
      <section className="welcome">
        <div><p className="eyebrow">{fullDays[today]}, your daily reset</p><h1>Good morning, Miles <span>✦</span></h1><p className="subhead">Small steps, done consistently.</p></div>
        <div className="date-card"><span>Today</span><strong>Nov 1</strong><small>Saturday</small></div>
      </section>

      <section className="overview" aria-label="Daily progress">
        <div className="progress-ring" style={{ '--progress': `${progress * 3.6}deg` }}><div><strong>{progress}%</strong><span>complete</span></div></div>
        <div><p className="eyebrow">Today’s progress</p><h2>{completed} of {habits.length} habits done</h2><p>Keep it light. You’re building a rhythm.</p></div>
        <div className="streak"><span className="flame">♨</span><div><strong>{totalThisWeek}</strong><span>check-ins this week</span></div></div>
      </section>

      <section className="section-head"><div><p className="eyebrow">Your rituals</p><h2>Today’s habits</h2></div><button className="add" onClick={() => setShowForm(true)}>+ Add habit</button></section>
      {showForm && <form className="add-form" onSubmit={addHabit}><input autoFocus value={newHabit} onChange={e => setNewHabit(e.target.value)} placeholder="e.g. Journal for five minutes"/><button>Add</button><button type="button" className="cancel" onClick={() => setShowForm(false)}>Cancel</button></form>}

      <section className="habit-list">
        {habits.map(habit => <article className={`habit ${habit.days[today] ? 'is-done' : ''}`} key={habit.id}>
          <button className={`habit-icon ${habit.color}`} onClick={() => toggleHabit(habit.id)} aria-label={`Mark ${habit.name} as ${habit.days[today] ? 'incomplete' : 'complete'}`}>{habit.days[today] ? '✓' : habit.icon}</button>
          <div className="habit-main"><h3>{habit.name}</h3><p>{habit.detail}</p></div>
          <div className="week" aria-label={`${habit.name} weekly progress`}>
            {dayNames.map((day, index) => <button key={`${habit.id}-${index}`} className={habit.days[index] ? 'checked' : ''} onClick={() => toggleHabit(habit.id, index)} aria-label={`${day} ${habit.days[index] ? 'complete' : 'incomplete'}`}><span>{day}</span><i>{habit.days[index] ? '✓' : ''}</i></button>)}
          </div>
          <button className="delete" onClick={() => deleteHabit(habit.id)} aria-label={`Delete ${habit.name}`}>×</button>
        </article>)}
      </section>
      {habits.length === 0 && <div className="empty"><span>✦</span><h3>A clean slate</h3><p>Add one tiny habit and begin there.</p></div>}
      <footer>Made for your steady days <span>•</span> Your habits are saved on this device</footer>
    </main>
  )
}
