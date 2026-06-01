import { useId } from 'react'
import DemoCard from './common/DemoCard'

function FormField({ label, type = 'text' }) {
  const id = useId()
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} type={type} name={id} />
    </div>
  )
}

export default function UseIdDemo() {
  return (
    <DemoCard
      title="Unique IDs"
      hook="useId"
      description="Generate stable unique IDs for accessibility (labels, aria attributes)."
    >
      <FormField label="Email" type="email" />
      <FormField label="Password" type="password" />
      <FormField label="Confirm Password" type="password" />
    </DemoCard>
  )
}
