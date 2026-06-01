import { useState, useDeferredValue, useMemo } from 'react'
import DemoCard from './common/DemoCard'

function slowFilter(list, query) {
  if (!query) return list
  const start = performance.now()
  while (performance.now() - start < 200) {
    /* simulate slow filter */
  }
  return list.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  )
}

const ALL_ITEMS = Array.from({ length: 8000 }, (_, i) => `Product ${i + 1}`)

export default function UseDeferredValueDemo() {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)

  const filtered = useMemo(
    () => slowFilter(ALL_ITEMS, deferredQuery),
    [deferredQuery]
  )

  const isStale = query !== deferredQuery

  return (
    <DemoCard
      title="Deferred Value"
      hook="useDeferredValue"
      description="Defer updating a value — input stays fast while expensive UI catches up."
    >
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search 8000 products..."
      />
      {isStale && <p className="pending">Filtering...</p>}
      <p>
        {filtered.length} results {deferredQuery && `for "${deferredQuery}"`}
      </p>
      <ul className="scroll-list">
        {filtered.slice(0, 15).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </DemoCard>
  )
}
