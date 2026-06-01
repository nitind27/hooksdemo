import { useRef, useState } from 'react'
import DemoCard from './common/DemoCard'

export default function UseRefDemo() {
  const inputRef = useRef(null)
  const renderCount = useRef(0)
  const [text, setText] = useState('')

  renderCount.current += 1

  const focusInput = () => inputRef.current?.focus()
  const selectAll = () => inputRef.current?.select()

  return (
    <DemoCard
      title="Mutable Refs"
      hook="useRef"
      description="Persist values across renders without causing re-renders. Also access DOM elements."
    >
      <p>Renders: {renderCount.current} (ref updates don't trigger re-render)</p>
      <input
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type here..."
      />
      <div className="state-row">
        <button type="button" onClick={focusInput}>
          Focus
        </button>
        <button type="button" onClick={selectAll}>
          Select All
        </button>
      </div>
    </DemoCard>
  )
}
