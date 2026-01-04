import { memo } from 'react'
import { formatCurrency } from '../utils/format.js'
import { Button } from '../components/Button.jsx'
import { InCardQtyControls } from './InCardQtyControls.jsx'
import './products.css'

export const ProductCard = memo(function ProductCard({ product, onOpenDetails }) {
  const inStock = (product.stock ?? 0) > 0

  return (
    <article className="productCard">
      <div className="productThumbWrap">
        <img className="productThumb" src={product.thumbnail} alt={product.title} loading="lazy" />
        <div className={`productBadge ${inStock ? 'productBadge--ok' : 'productBadge--out'}`}>
          {inStock ? 'In stock' : 'Out of stock'}
        </div>
      </div>

      <div className="productInfo">
        <div className="productTopRow">
          <div className="productTitle" title={product.title}>
            {product.title}
          </div>
          <div className="productPrice">{formatCurrency(product.price)}</div>
        </div>

        <div className="productMeta">
          <span className="pill">{product.category}</span>
          <span className="mutedText">Stock: {product.stock ?? 0}</span>
        </div>

        <div className="productActions">
          <Button variant="ghost" size="sm" type="button" onClick={() => onOpenDetails?.(product)}>
            Details
          </Button>
          <InCardQtyControls product={product} />
        </div>
      </div>
    </article>
  )
})


