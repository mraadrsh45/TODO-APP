export default function FilterBar({ current, onChange, counts }) {
  const filters = [
    { key: 'all',       label: `All (${counts.total})` },
    { key: 'active',    label: `Active (${counts.active})` },
    { key: 'completed', label: `Done (${counts.completed})` },
  ]

  return (
    <nav className="filter-bar" aria-label="Task filters">
      {filters.map(f => (
        <button
          key={f.key}
          id={`filter-${f.key}`}
          className={`filter-btn ${current === f.key ? 'active' : ''}`}
          onClick={() => onChange(f.key)}
          aria-pressed={current === f.key}
        >
          {f.label}
        </button>
      ))}
    </nav>
  )
}
