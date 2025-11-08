import React from 'react'
export default function ProductCard({product}){
  return (
    <div className="card">
      <div className="thumb">
        <img src={product.image} alt={product.name} onError={(e)=>{e.target.src='/static/images/placeholder.png'}}/>
      </div>
      <div className="body">
        <h3>{product.name}</h3>
        <p className="brand">{product.brand}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <button className="buy">Add to cart</button>
      </div>
    </div>
  )
}
