import DemoCard from './common/DemoCard'
import { useCounter } from '../hooks/useCounter'
import { useWindowWidth } from '../hooks/useWindowWidth'

export default function CustomHookDemo() {
  const { count, increment, decrement, reset } = useCounter(0)
  const width = useWindowWidth()

  return (
    <DemoCard
      title="Custom Hooks"
      hook="useCounter + useWindowWidth"
      description="Extract reusable logic into your own hooks. useDebugValue labels hooks in DevTools."
    >
      <div className="state-row">
        <button type="button" onClick={decrement}>
          −
        </button>
        <strong>{count}</strong>
        <button type="button" onClick={increment}>
          +
        </button>
        <button type="button" onClick={reset}>
          Reset
        </button>
      </div>
      <p>
        Window width: <strong>{width}px</strong> (resize browser to test)
      </p>
    </DemoCard>
  )
}
