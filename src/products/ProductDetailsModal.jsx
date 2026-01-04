import { formatCurrency } from '../utils/format.js'
import { Button } from '../components/Button.jsx'
import { Modal } from '../components/Modal.jsx'
import { InCardQtyControls } from './InCardQtyControls.jsx'
import './details.css'

export function ProductDetailsModal({ product, isOpen, onClose }) {
  const inStock = (product?.stock ?? 0) > 0

  return (
    <Modal title="Product details" isOpen={isOpen} onClose={onClose}>
      {!product ? null : (
        <div className="details">
          <img className="detailsThumb" src={product.thumbnail} alt={product.title} />
          <div className="detailsBody">
            <div className="detailsTitle">{product.title}</div>
            <div className="detailsMeta">
              <span className="pill">{product.category}</span>
              <span className={`detailsStock ${inStock ? 'detailsStock--ok' : 'detailsStock--out'}`}>
                {inStock ? `In stock (${product.stock})` : 'Out of stock'}
              </span>
            </div>
            <div className="detailsPrice">{formatCurrency(product.price)}</div>
            {product.description ? <div className="detailsDesc">{product.description}</div> : null}
            <div className="detailsActions">
              <Button variant="ghost" type="button" onClick={onClose}>
                Close
              </Button>
              <InCardQtyControls product={product} />
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}


