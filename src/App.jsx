import { useState } from 'react'
import './App.css'
import PropsDemo from './components/PropsDemo'
import UseStateDemo from './components/UseStateDemo'
import UseEffectDemo from './components/UseEffectDemo'
import UseContextDemo from './components/UseContextDemo'
import UseReducerDemo from './components/UseReducerDemo'
import UseMemoCallbackDemo from './components/UseMemoCallbackDemo'
import UseRefDemo from './components/UseRefDemo'
import UseImperativeHandleDemo from './components/UseImperativeHandleDemo'
import UseLayoutEffectDemo from './components/UseLayoutEffectDemo'
import UseIdDemo from './components/UseIdDemo'
import UseTransitionDemo from './components/UseTransitionDemo'
import UseDeferredValueDemo from './components/UseDeferredValueDemo'
import UseSyncExternalStoreDemo from './components/UseSyncExternalStoreDemo'
import UseInsertionEffectDemo from './components/UseInsertionEffectDemo'
import CustomHookDemo from './components/CustomHookDemo'

const SECTIONS = [
  { id: 'props', label: 'Props', component: PropsDemo },
  { id: 'useState', label: 'useState', component: UseStateDemo },
  { id: 'useEffect', label: 'useEffect', component: UseEffectDemo },
  { id: 'useContext', label: 'useContext', component: UseContextDemo },
  { id: 'useReducer', label: 'useReducer', component: UseReducerDemo },
  { id: 'useMemo', label: 'useMemo / useCallback', component: UseMemoCallbackDemo },
  { id: 'useRef', label: 'useRef', component: UseRefDemo },
  { id: 'useImperativeHandle', label: 'useImperativeHandle', component: UseImperativeHandleDemo },
  { id: 'useLayoutEffect', label: 'useLayoutEffect', component: UseLayoutEffectDemo },
  { id: 'useId', label: 'useId', component: UseIdDemo },
  { id: 'useTransition', label: 'useTransition', component: UseTransitionDemo },
  { id: 'useDeferredValue', label: 'useDeferredValue', component: UseDeferredValueDemo },
  { id: 'useSyncExternalStore', label: 'useSyncExternalStore', component: UseSyncExternalStoreDemo },
  { id: 'useInsertionEffect', label: 'useInsertionEffect', component: UseInsertionEffectDemo },
  { id: 'custom', label: 'Custom Hooks', component: CustomHookDemo },
]

function App() {
  const [active, setActive] = useState('props')
  const ActiveComponent = SECTIONS.find((s) => s.id === active)?.component ?? PropsDemo

  return (
    <div className="app">
      <header className="app-header">
        <h1>React Hooks Demo</h1>
        <p>All built-in hooks in function components — props, state, effects & more</p>
      </header>

      <div className="app-layout">
        <nav className="sidebar">
          <h3>Hooks & Concepts</h3>
          <ul>
            {SECTIONS.map(({ id, label }) => (
              <li key={id}>
                <button
                  type="button"
                  className={active === id ? 'active' : ''}
                  onClick={() => setActive(id)}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <main className="content">
          <ActiveComponent />
        </main>
      </div>

      <footer className="app-footer">
        <p>
          {SECTIONS.length} demos · React 19 ·{' '}
          <a href="https://react.dev/reference/react" target="_blank" rel="noreferrer">
            Official docs
          </a>
        </p>
      </footer>
    </div>
  )
}

export default App
