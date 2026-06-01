import DemoCard from './common/DemoCard'

function UserCard({ name, role, avatar, onGreet }) {
  return (
    <div className="user-card">
      <span className="avatar">{avatar}</span>
      <div>
        <strong>{name}</strong>
        <span className="role">{role}</span>
      </div>
      <button type="button" onClick={() => onGreet(name)}>
        Say Hi
      </button>
    </div>
  )
}

function ProductItem({ product }) {
  const { id, title, price, inStock } = product
  return (
    <li className={inStock ? '' : 'out-of-stock'}>
      #{id} {title} — ${price} {inStock ? '✓' : '(sold out)'}
    </li>
  )
}

export default function PropsDemo() {
  const users = [
    { name: 'Alice', role: 'Developer', avatar: '👩‍💻' },
    { name: 'Bob', role: 'Designer', avatar: '🎨' },
  ]

  const products = [
    { id: 1, title: 'Keyboard', price: 79, inStock: true },
    { id: 2, title: 'Mouse', price: 49, inStock: false },
  ]

  const handleGreet = (name) => alert(`Hello, ${name}!`)

  return (
    <DemoCard
      title="Props — Parent to Child"
      hook="props"
      description="Pass data and callbacks from parent to child components."
    >
      <div className="props-grid">
        {users.map((user) => (
          <UserCard key={user.name} {...user} onGreet={handleGreet} />
        ))}
      </div>
      <ul className="product-list">
        {products.map((p) => (
          <ProductItem key={p.id} product={p} />
        ))}
      </ul>
    </DemoCard>
  )
}
