import { useSyncExternalStore } from 'react'
import DemoCard from './common/DemoCard'
import {
  subscribe,
  getSnapshot,
  getServerSnapshot,
} from '../hooks/useOnlineStatus'

export default function UseSyncExternalStoreDemo() {
  const isOnline = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )

  return (
    <DemoCard
      title="External Store"
      hook="useSyncExternalStore"
      description="Subscribe to external data sources (browser APIs, stores) with SSR support."
    >
      <div className={`status-badge ${isOnline ? 'online' : 'offline'}`}>
        {isOnline ? '🟢 Online' : '🔴 Offline'}
      </div>
      <p>Toggle your network in DevTools to see this update.</p>
    </DemoCard>
  )
}
