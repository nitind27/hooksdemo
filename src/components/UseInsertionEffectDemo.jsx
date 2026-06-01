import { useInsertionEffect, useState } from 'react'
import DemoCard from './common/DemoCard'

export default function UseInsertionEffectDemo() {
  const [color, setColor] = useState('#6366f1')

  useInsertionEffect(() => {
    const styleId = 'dynamic-hook-style'
    let styleEl = document.getElementById(styleId)
    if (!styleEl) {
      styleEl = document.createElement('style')
      styleEl.id = styleId
      document.head.appendChild(styleEl)
    }
    styleEl.textContent = `.dynamic-box { background: ${color}; }`
  }, [color])

  return (
    <DemoCard
      title="CSS Injection"
      hook="useInsertionEffect"
      description="Runs before DOM mutations — mainly for CSS-in-JS libraries to inject styles early."
    >
      <div className="dynamic-box">Styled by injected CSS</div>
      <input
        type="color"
        value={color}
        onChange={(e) => setColor(e.target.value)}
      />
      <p className="demo-desc">Current color: {color}</p>
    </DemoCard>
  )
}
