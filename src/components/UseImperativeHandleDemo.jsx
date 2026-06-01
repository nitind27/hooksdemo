import { useRef, useImperativeHandle } from 'react'
import DemoCard from './common/DemoCard'

function FancyInput({ ref, placeholder }) {
  const inputRef = useRef(null)

  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current?.focus(),
    clear: () => {
      if (inputRef.current) inputRef.current.value = ''
    },
    getValue: () => inputRef.current?.value ?? '',
  }))

  return <input ref={inputRef} placeholder={placeholder} />
}

export default function UseImperativeHandleDemo() {
  const fancyRef = useRef(null)

  return (
    <DemoCard
      title="Expose Child Methods"
      hook="useImperativeHandle"
      description="Customize the instance value exposed to parent refs (used with ref on child)."
    >
      <FancyInput ref={fancyRef} placeholder="Parent controls this input..." />
      <div className="state-row">
        <button type="button" onClick={() => fancyRef.current?.focus()}>
          Focus
        </button>
        <button type="button" onClick={() => fancyRef.current?.clear()}>
          Clear
        </button>
        <button
          type="button"
          onClick={() => alert(`Value: ${fancyRef.current?.getValue()}`)}
        >
          Get Value
        </button>
      </div>
    </DemoCard>
  )
}
