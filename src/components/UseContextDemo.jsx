import DemoCard from './common/DemoCard'
import { useTheme } from '../context/ThemeContext'

function ThemeButton() {
  const { theme, toggleTheme } = useTheme()
  return (
    <button type="button" onClick={toggleTheme}>
      Switch to {theme === 'light' ? 'Dark' : 'Light'} mode
    </button>
  )
}

function ThemeDisplay() {
  const { theme } = useTheme()
  return (
    <div className={`theme-box theme-${theme}`}>
      Current theme: <strong>{theme}</strong>
    </div>
  )
}

export default function UseContextDemo() {
  return (
    <DemoCard
      title="Shared Context"
      hook="useContext"
      description="Read global values without prop drilling. Provider wraps the app."
    >
      <ThemeDisplay />
      <ThemeButton />
    </DemoCard>
  )
}
