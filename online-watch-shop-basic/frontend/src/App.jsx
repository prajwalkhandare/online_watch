
import React, { useEffect, useState } from 'react'

export default function App() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    fetch('/api/products')
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  return (
    <div className="container">
      <h1>Online Watch Shop</h1>
      <div className="grid">
        {products.map(p => (
          <div key={p.id} className="card">
            <img src={p.image} alt={p.name} />
            <h2>{p.name}</h2>
            <p>${p.price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
