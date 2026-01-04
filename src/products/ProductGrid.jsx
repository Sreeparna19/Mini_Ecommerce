import { memo } from 'react'
import { ProductCard } from './ProductCard.jsx'
import './products.css'

export const ProductGrid = memo(function ProductGrid({ products, onOpenDetails }) {
  if (!products.length) {
    return (
      <div className="emptyState">
        <div className="emptyTitle">No products found</div>
        <div className="emptySub">Try changing your search, category, or sort order.</div>
      </div>
    )
  }

  return (
    <div className="productGrid" role="list">
      {products.map((p) => (
        <div key={p.id} role="listitem">
          <ProductCard product={p} onOpenDetails={onOpenDetails} />
        </div>
      ))}
    </div>
  )
})


