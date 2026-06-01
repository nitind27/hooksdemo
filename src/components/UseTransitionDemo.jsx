import { useState, useTransition } from 'react'
import DemoCard from './common/DemoCard'

function slowRender(count) {
  const items = []
  for (let i = 0; i < count; i++) {
    items.push(`Item ${i + 1}`)
  }
  return items
}

export default function UseTransitionDemo() {
  const [query, setQuery] = useState('')
  const [isPending, startTransition] = useTransition()
  const [items, setItems] = useState(() => slowRender(5000))

  const handleChange = (e) => {
    const value = e.target.value
    setQuery(value)
    startTransition(() => {
      const count = value ? Math.min(5000, value.length * 1000) : 5000
      setItems(slowRender(count))
    })
  }

  return (
    <DemoCard
      title="Non-Blocking Updates"
      hook="useTransition"
      description="Mark state updates as transitions — UI stays responsive during heavy renders."
    >
      <input
        value={query}
        onChange={handleChange}
        placeholder="Type to change list size..."
      />
      {isPending && <p className="pending">Updating list...</p>}
      <p>Showing {items.length} items</p>
      <ul className="scroll-list">
        {items.slice(0, 20).map((item) => (
          <li key={item}>{item}</li>
        ))}
        {items.length > 20 && <li>...and {items.length - 20} more</li>}
      </ul>
    </DemoCard>
  )
}
