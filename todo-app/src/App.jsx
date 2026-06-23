import { useState, useEffect } from 'react'
import TaskItem from './components/TaskItem'
import AddTaskForm from './components/AddTaskForm'
import FilterBar from './components/FilterBar'
import PlannerView from './components/PlannerView'
import './index.css'

const STORAGE_KEY = 'react-todos-v1'

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [filter, setFilter] = useState('all')
  const [view, setView] = useState('list') // 'list' or 'planner'

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (text, priority, dueDate = null) => {
    if (!text.trim()) return
    setTasks(prev => [
      {
        id: crypto.randomUUID(),
        text: text.trim(),
        priority,
        completed: false,
        createdAt: new Date().toISOString(),
        dueDate: dueDate || null,
      },
      ...prev,
    ])
  }

  const toggleTask = (id) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  const editTask = (id, newTextOrUpdates) => {
    const updates = typeof newTextOrUpdates === 'string'
      ? { text: newTextOrUpdates }
      : newTextOrUpdates

    setTasks(prev =>
      prev.map(t => {
        if (t.id === id) {
          const merged = { ...t, ...updates }
          if (merged.text) merged.text = merged.text.trim()
          return merged
        }
        return t
      })
    )
  }

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const clearCompleted = () => {
    setTasks(prev => prev.filter(t => !t.completed))
  }

  const filtered = tasks.filter(t => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const stats = {
    total: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-badge">⚡ Task Manager</div>
        <h1>My To-Do List</h1>
        <p className="header-sub">Stay organised. Stay productive.</p>
      </header>

      {/* View Switcher Tabs */}
      <div className="view-switcher" role="tablist" aria-label="Views">
        <button
          id="view-list-tab"
          role="tab"
          aria-selected={view === 'list'}
          className={`view-tab-btn ${view === 'list' ? 'active' : ''}`}
          onClick={() => setView('list')}
        >
          📋 List View
        </button>
        <button
          id="view-planner-tab"
          role="tab"
          aria-selected={view === 'planner'}
          className={`view-tab-btn ${view === 'planner' ? 'active' : ''}`}
          onClick={() => setView('planner')}
        >
          📅 Planner Board
        </button>
      </div>

      <AddTaskForm onAdd={addTask} />

      {view === 'list' ? (
        <>
          {tasks.length > 0 && (
            <div className="stats">
              <div className="stat-chip">📋 <strong>{stats.total}</strong> total</div>
              <div className="stat-chip">🔵 <strong>{stats.active}</strong> active</div>
              <div className="stat-chip">✅ <strong>{stats.completed}</strong> done</div>
            </div>
          )}

          <FilterBar current={filter} onChange={setFilter} counts={stats} />

          <div className="task-list">
            {filtered.length === 0 ? (
              <div className="task-empty">
                <span className="empty-icon">
                  {filter === 'completed' ? '🎉' : '📭'}
                </span>
                <p>
                  {filter === 'completed'
                    ? 'No completed tasks yet.'
                    : filter === 'active'
                    ? 'No active tasks — you\'re all caught up!'
                    : 'Add your first task above to get started!'}
                </p>
              </div>
            ) : (
              filtered.map(task => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onEdit={editTask}
                  onDelete={deleteTask}
                />
              ))
            )}
          </div>

          {stats.completed > 0 && (
            <button className="clear-btn" onClick={clearCompleted}>
              🗑 Clear {stats.completed} completed task{stats.completed !== 1 ? 's' : ''}
            </button>
          )}
        </>
      ) : (
        <PlannerView
          tasks={tasks}
          onToggle={toggleTask}
          onEdit={editTask}
          onDelete={deleteTask}
        />
      )}
    </div>
  )
}
