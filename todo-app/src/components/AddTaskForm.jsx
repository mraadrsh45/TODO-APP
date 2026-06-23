import { useState } from 'react'

export default function AddTaskForm({ onAdd }) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')
  const [dueDate, setDueDate] = useState('')

  const todayStr = new Date().toISOString().split('T')[0]
  const tomorrowStr = (() => {
    const d = new Date()
    d.setDate(d.getDate() + 1)
    return d.toISOString().split('T')[0]
  })()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    onAdd(text, priority, dueDate || null)
    setText('')
    setPriority('medium')
    setDueDate('')
  }

  return (
    <form className="add-form" onSubmit={handleSubmit} aria-label="Add new task">
      <div className="add-form-row">
        <input
          id="task-input"
          className="add-input"
          type="text"
          placeholder="What needs to be done?"
          value={text}
          onChange={e => setText(e.target.value)}
          aria-label="New task description"
        />
        <select
          id="priority-select"
          className="priority-select"
          value={priority}
          onChange={e => setPriority(e.target.value)}
          aria-label="Task priority"
        >
          <option value="high">🔴 High</option>
          <option value="medium">🟡 Medium</option>
          <option value="low">🟢 Low</option>
        </select>
        <button
          id="add-task-btn"
          className="add-btn"
          type="submit"
          aria-label="Add task"
        >
          + Add
        </button>
      </div>

      <div className="add-form-schedule-row">
        <div className="schedule-input-wrapper">
          <span className="calendar-icon">📅</span>
          <input
            id="due-date-input"
            className="due-date-input"
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
            aria-label="Due date"
          />
        </div>
        <div className="schedule-shortcuts">
          <button
            type="button"
            className={`shortcut-btn ${dueDate === todayStr ? 'active' : ''}`}
            onClick={() => setDueDate(dueDate === todayStr ? '' : todayStr)}
          >
            Today
          </button>
          <button
            type="button"
            className={`shortcut-btn ${dueDate === tomorrowStr ? 'active' : ''}`}
            onClick={() => setDueDate(dueDate === tomorrowStr ? '' : tomorrowStr)}
          >
            Tomorrow
          </button>
          {dueDate && (
            <button
              type="button"
              className="shortcut-btn clear"
              onClick={() => setDueDate('')}
              title="Clear date"
            >
              Clear
            </button>
          )}
        </div>
      </div>
    </form>
  )
}
