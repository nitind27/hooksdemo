import { useState, useLayoutEffect, useRef } from 'react'
import DemoCard from './common/DemoCard'

export default function UseLayoutEffectDemo() {
  const [text, setText] = useState('Short')
  const boxRef = useRef(null)
  const [size, setSize] = useState({ width: 0, height: 0 })

  useLayoutEffect(() => {
    if (boxRef.current) {
      const { offsetWidth, offsetHeight } = boxRef.current
      setSize({ width: offsetWidth, height: offsetHeight })
    }
  }, [text])

  return (
    <DemoCard
      title="Synchronous Layout"
      hook="useLayoutEffect"
      description="Like useEffect but runs before browser paint — use for DOM measurements to avoid flicker."
    >
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
      />
      <div ref={boxRef} className="measure-box">
        {text}
      </div>
      <p>
        Box size: {size.width} × {size.height}px
      </p>
    </DemoCard>
  )
}
