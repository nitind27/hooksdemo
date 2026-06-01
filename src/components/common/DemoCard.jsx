export default function DemoCard({ title, hook, description, children }) {
  return (
    <section className="demo-card">
      <header className="demo-card-header">
        <h2>{title}</h2>
        <code className="hook-badge">{hook}</code>
      </header>
      {description && <p className="demo-desc">{description}</p>}
      <div className="demo-body">{children}</div>
    </section>
  )
}
