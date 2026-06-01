import { useState, useEffect } from 'react'
import DemoCard from './common/DemoCard'

export default function UseEffectDemo() {
  const [seconds, setSeconds] = useState(0)
  const [userId, setUserId] = useState(1)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  // Effect 1: Timer with cleanup
  useEffect(() => {
    const id = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => clearInterval(id)
  }, [])

  // Effect 2: Fetch data when userId changes
  useEffect(() => {
    setLoading(true)
    const controller = new AbortController()

    fetch(`https://jsonplaceholder.typicode.com/users/${userId}`, {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => {
        setUser(data)
        setLoading(false)
      })
      .catch((err) => {
        if (err.name !== 'AbortError') setLoading(false)
      })

    return () => controller.abort()
  }, [userId])

  // Effect 3: Update document title
  useEffect(() => {
    document.title = `Timer: ${seconds}s`
    return () => {
      document.title = 'React Hooks Demo'
    }
  }, [seconds])

  return (
    <DemoCard
      title="Side Effects"
      hook="useEffect"
      description="Run code after render: timers, fetching, subscriptions. Return cleanup on unmount."
    >
      <p>
        Timer running: <strong>{seconds}s</strong> (check browser tab title)
      </p>

      <div className="state-row">
        <button type="button" onClick={() => setUserId(1)}>
          User 1
        </button>
        <button type="button" onClick={() => setUserId(2)}>
          User 2
        </button>
        <button type="button" onClick={() => setUserId(3)}>
          User 3
        </button>
      </div>

      {loading && <p>Loading user...</p>}
      {user && !loading && (
        <div className="fetch-result">
          <strong>{user.name}</strong>
          <br />
          {user.email}
       
        </div>
      )}
    </DemoCard>
  )
}
