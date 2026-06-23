import { useState } from 'react'

const getDueDateLabel = (dueDateStr, completed) => {
  if (!dueDateStr) return null

  const todayStr = new Date().toISOString().split('T')[0]
  const tomorrowStr = (() => {
    const d = new Date()
    d.setDate(d.getDate() + 1)
    return d.toISOString().split('T')[0]
  })()

  if (dueDateStr === todayStr) {
    return { text: 'Today', type: 'today' }
  }
  if (dueDateStr === tomorrowStr) {
    return { text: 'Tomorrow', type: 'tomorrow' }
  }

  if (dueDateStr < todayStr && !completed) {
    return { text: 'Overdue', type: 'overdue' }
  }

  const date = new Date(dueDateStr + 'T00:00:00')
  const formatted = date.toLocaleDateString('en-US', {
    month: 'short', day: 'numeric',
  })
  return { text: formatted, type: 'future' }
}

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [editText, setEditText] = useState(task.text)
  const [editPriority, setEditPriority] = useState(task.priority)
  const [editDueDate, setEditDueDate] = useState(task.dueDate || '')

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(task.id, {
        text: editText.trim(),
        priority: editPriority,
        dueDate: editDueDate || null,
      })
      setEditing(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter')  handleSave()
    if (e.key === 'Escape') {
      setEditText(task.text)
      setEditPriority(task.priority)
      setEditDueDate(task.dueDate || '')
      setEditing(false)
    }
  }

  const startEditing = () => {
    setEditText(task.text)
    setEditPriority(task.priority)
    setEditDueDate(task.dueDate || '')
    setEditing(true)
  }

  const formattedDate = new Date(task.createdAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric',
  })

  const dateLabel = getDueDateLabel(task.dueDate, task.completed)

  return (
    <div className={`task-item priority-${task.priority} ${task.completed ? 'completed' : ''}`}>
      {/* Checkbox */}
      <button
        className={`task-checkbox ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
        title={task.completed ? 'Mark incomplete' : 'Mark complete'}
      />

      {/* Body */}
      <div className="task-body">
        {editing ? (
          <div className="task-edit-fields">
            <input
              className="task-edit-input"
              value={editText}
              onChange={e => setEditText(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus
              aria-label="Edit task text"
            />
            <div className="task-edit-meta-row">
              <select
                className="task-edit-priority"
                value={editPriority}
                onChange={e => setEditPriority(e.target.value)}
                aria-label="Edit task priority"
              >
                <option value="high">🔴 High</option>
                <option value="medium">🟡 Medium</option>
                <option value="low">🟢 Low</option>
              </select>
              <input
                className="task-edit-date"
                type="date"
                value={editDueDate}
                onChange={e => setEditDueDate(e.target.value)}
                aria-label="Edit task due date"
              />
            </div>
          </div>
        ) : (
          <div className="task-text">{task.text}</div>
        )}
        <div className="task-meta">
          <span className={`priority-tag ${task.priority}`}>{task.priority}</span>
          {dateLabel && (
            <span className={`due-date-tag ${dateLabel.type}`}>
              📅 {dateLabel.text}
            </span>
          )}
          <span className="task-date">Added {formattedDate}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="task-actions">
        {editing ? (
          <button
            className="action-btn save"
            onClick={handleSave}
            title="Save"
            aria-label="Save task"
          >
            💾
          </button>
        ) : (
          <button
            className="action-btn edit"
            onClick={startEditing}
            title="Edit task"
            aria-label="Edit task"
          >
            ✏️
          </button>
        )}
        <button
          className="action-btn delete"
          onClick={() => onDelete(task.id)}
          title="Delete task"
          aria-label="Delete task"
        >
          🗑
        </button>
      </div>
    </div>
  )
}
