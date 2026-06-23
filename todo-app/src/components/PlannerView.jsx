import React from 'react'

export default function PlannerView({ tasks, onToggle, onEdit, onDelete }) {
  const todayStr = new Date().toISOString().split('T')[0]
  const tomorrowStr = (() => {
    const d = new Date()
    d.setDate(d.getDate() + 1)
    return d.toISOString().split('T')[0]
  })()
  const endOfWeekStr = (() => {
    const d = new Date()
    d.setDate(d.getDate() + 7)
    return d.toISOString().split('T')[0]
  })()

  // Filter tasks into planners
  const todayTasks = tasks.filter(t => t.dueDate === todayStr)
  const tomorrowTasks = tasks.filter(t => t.dueDate === tomorrowStr)
  const thisWeekTasks = tasks.filter(t => t.dueDate && t.dueDate > tomorrowStr && t.dueDate <= endOfWeekStr)
  const laterTasks = tasks.filter(t => t.dueDate && t.dueDate > endOfWeekStr)
  const unscheduledTasks = tasks.filter(t => !t.dueDate)

  const columns = [
    { id: 'today',       title: '☀️ Today',       tasks: todayTasks,       defaultDate: todayStr },
    { id: 'tomorrow',    title: '🌅 Tomorrow',    tasks: tomorrowTasks,    defaultDate: tomorrowStr },
    { id: 'thisWeek',    title: '📅 This Week',   tasks: thisWeekTasks,    defaultDate: endOfWeekStr },
    { id: 'later',       title: '⏳ Later',       tasks: laterTasks,       defaultDate: '' },
    { id: 'unscheduled', title: '📥 Unscheduled', tasks: unscheduledTasks, defaultDate: '' },
  ]

  return (
    <div className="planner-board">
      {columns.map(col => (
        <div key={col.id} className="planner-column" id={`col-${col.id}`}>
          <div className="planner-column-header">
            <h3>{col.title}</h3>
            <span className="planner-column-count">{col.tasks.length}</span>
          </div>

          <div className="planner-column-body">
            {col.tasks.length === 0 ? (
              <div className="planner-column-empty">
                <span className="empty-small-icon">✨</span>
                <p>No tasks planned</p>
              </div>
            ) : (
              col.tasks.map(task => (
                <div
                  key={task.id}
                  className={`planner-card priority-${task.priority} ${task.completed ? 'completed' : ''}`}
                >
                  <div className="planner-card-header">
                    <button
                      className={`task-checkbox ${task.completed ? 'checked' : ''}`}
                      onClick={() => onToggle(task.id)}
                      aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
                      title={task.completed ? 'Mark incomplete' : 'Mark complete'}
                    />
                    <span className="planner-card-text">{task.text}</span>
                  </div>

                  {task.dueDate && col.id !== 'today' && col.id !== 'tomorrow' && (
                    <div className="planner-card-date">
                      📅 {new Date(task.dueDate + 'T00:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                    </div>
                  )}

                  <div className="planner-card-footer">
                    <span className={`priority-tag ${task.priority}`}>{task.priority}</span>
                    <div className="planner-card-actions">
                      {/* Move to Today */}
                      {task.dueDate !== todayStr && (
                        <button
                          className="planner-action-btn"
                          onClick={() => onEdit(task.id, { dueDate: todayStr })}
                          title="Schedule for Today"
                        >
                          ☀️
                        </button>
                      )}

                      {/* Move to Tomorrow */}
                      {task.dueDate !== tomorrowStr && (
                        <button
                          className="planner-action-btn"
                          onClick={() => onEdit(task.id, { dueDate: tomorrowStr })}
                          title="Schedule for Tomorrow"
                        >
                          🌅
                        </button>
                      )}

                      {/* Custom Date Picker Action */}
                      <div className="planner-action-btn date-picker-wrapper" title="Set custom date">
                        <span>📅</span>
                        <input
                          type="date"
                          value={task.dueDate || ''}
                          onChange={e => onEdit(task.id, { dueDate: e.target.value || null })}
                        />
                      </div>

                      {/* Remove Date / Unschedule */}
                      {task.dueDate && (
                        <button
                          className="planner-action-btn unschedule"
                          onClick={() => onEdit(task.id, { dueDate: null })}
                          title="Unschedule task"
                        >
                          📥
                        </button>
                      )}

                      {/* Delete */}
                      <button
                        className="planner-action-btn delete"
                        onClick={() => onDelete(task.id)}
                        title="Delete task"
                      >
                        🗑
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
