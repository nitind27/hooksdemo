import { useState } from 'react'
import DemoCard from './common/DemoCard'

export default function UseStateDemo() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')
  const [isOn, setIsOn] = useState(false)
  const [items, setItems] = useState(['React', 'Vite', 'Node'])

  const addItem = () => {
    if (name.trim()) {
      setItems((prev) => [...prev, name.trim()])
      setName('')
    }
  }

  return (
    <DemoCard
      title="Local State"
      hook="useState"
      description="Store and update component state. Updates trigger re-renders."
    >
      <div className="state-row">
        <button type="button" onClick={() => setCount((c) => c + 1)}>
          Count: {count}
        </button>
        <button type="button" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>

      <div className="state-row">
        <label>
          Toggle:{' '}
          <button type="button" onClick={() => setIsOn((v) => !v)}>
            {isOn ? '🟢 ON' : '🔴 OFF'}
          </button>
        </label>
      </div>

      <div className="state-row">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add a skill..."
          onKeyDown={(e) => e.key === 'Enter' && addItem()}
        />
        <button type="button" onClick={addItem}>
          Add
        </button>
      </div>
      <ul className="tag-list">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </DemoCard>
  )
}
