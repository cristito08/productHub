import type { Product } from '../types';

export default function ProductCard({ product } : { product: Product }) {
  return (
    <div>
      <h2>{product.name}</h2>
      <p>{product.description}</p>
      <p>${product.price.toFixed(2)}</p>
    </div>
  )
}
