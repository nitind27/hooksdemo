import { useState, useDebugValue } from 'react'

export function useCounter(initial = 0) {
  const [count, setCount] = useState(initial)

  useDebugValue(count > 10 ? 'High' : 'Low')

  const increment = () => setCount((c) => c + 1)
  const decrement = () => setCount((c) => c - 1)
  const reset = () => setCount(initial)

  return { count, increment, decrement, reset }
}
