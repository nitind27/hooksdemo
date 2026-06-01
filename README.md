# React Hooks Demo

A hands-on demo app covering **all React built-in hooks** in function components, plus props, state, and custom hooks.

## Run

```bash
cd react-hooks-demo
npm install
npm run dev
```

Open http://localhost:5173 and use the sidebar to switch between demos.

## What's covered

| Demo | Hook / Concept |
|------|----------------|
| Props | Passing data & callbacks parent → child |
| useState | Counter, toggle, list state |
| useEffect | Timer, fetch API, document title |
| useContext | Theme provider (no prop drilling) |
| useReducer | Action-based counter with step |
| useMemo / useCallback | Expensive filter + memoized child |
| useRef | DOM focus + render count without re-render |
| useImperativeHandle | Expose child methods to parent ref |
| useLayoutEffect | Measure DOM before paint |
| useId | Accessible form label IDs |
| useTransition | Non-blocking heavy list updates |
| useDeferredValue | Defer search while typing |
| useSyncExternalStore | Online/offline status |
| useInsertionEffect | Inject dynamic CSS |
| Custom Hooks | `useCounter`, `useWindowWidth`, `useDebugValue` |

## Project structure

```
src/
├── App.jsx                 # Main layout + navigation
├── context/
│   └── ThemeContext.jsx    # useContext example
├── hooks/
│   ├── useCounter.js       # Custom hook + useDebugValue
│   ├── useWindowWidth.js   # Custom hook + useEffect
│   └── useOnlineStatus.js  # useSyncExternalStore helpers
└── components/
    ├── PropsDemo.jsx
    ├── UseStateDemo.jsx
    ├── UseEffectDemo.jsx
    └── ... (one file per hook)
```
