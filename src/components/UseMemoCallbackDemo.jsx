import { useState, useMemo, useCallback, memo } from 'react'
import DemoCard from './common/DemoCard'

const ExpensiveList = memo(function ExpensiveList({ items, onRemove }) {
  console.log('ExpensiveList rendered')
  return (
    <ul className="tag-list">
      {items.map((item, i) => (
        <li key={item}>
          {item}{' '}
          <button type="button" onClick={() => onRemove(i)}>
            ×
          </button>
        </li>
      ))}
    </ul>
  )
})

function slowFilter(items, query) {
  const start = performance.now()
  while (performance.now() - start < 100) {
    /* simulate slow work */
  }
  return items.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  )
}

export default function UseMemoCallbackDemo() {
  const [query, setQuery] = useState('')
  const [items, setItems] = useState(['JavaScript', 'TypeScript', 'Python', 'Rust'])
  const [unrelated, setUnrelated] = useState(0)

  const filtered = useMemo(
    () => slowFilter(items, query),
    [items, query]
  )

  const handleRemove = useCallback((index) => {
    setItems((prev) => prev.filter((_, i) => i !== index))
  }, [])

  return (
    <DemoCard
      title="Memoization"
      hook="useMemo + useCallback"
      description="useMemo caches computed values. useCallback caches function references for child memo components."
    >
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter languages..."
      />
      <ExpensiveList items={filtered} onRemove={handleRemove} />
      <button type="button" onClick={() => setUnrelated((n) => n + 1)}>
        Unrelated state: {unrelated} (list won't re-render if query/items unchanged)
      </button>
    </DemoCard>
  )
}
