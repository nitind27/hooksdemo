import { useReducer } from 'react'
import DemoCard from './common/DemoCard'

const initialState = { count: 0, step: 1 }

function reducer(state, action) {
  switch (action.type) {
    case 'increment':
      return { ...state, count: state.count + state.step }
    case 'decrement':
      return { ...state, count: state.count - state.step }
    case 'setStep':
      return { ...state, step: action.payload }
    case 'reset':
      return initialState
    default:
      return state
  }
}

export default function UseReducerDemo() {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <DemoCard
      title="Complex State Logic"
      hook="useReducer"
      description="Manage state with a reducer function — great for multi-field or action-based updates."
    >
      <p>
        Count: <strong>{state.count}</strong> (step: {state.step})
      </p>
      <div className="state-row">
        <button type="button" onClick={() => dispatch({ type: 'decrement' })}>
          −
        </button>
        <button type="button" onClick={() => dispatch({ type: 'increment' })}>
          +
        </button>
        <button type="button" onClick={() => dispatch({ type: 'reset' })}>
          Reset
        </button>
      </div>
      <label>
        Step:{' '}
        <input
          type="number"
          min="1"
          value={state.step}
          onChange={(e) =>
            dispatch({ type: 'setStep', payload: Number(e.target.value) || 1 })
          }
        />
      </label>
    </DemoCard>
  )
}
