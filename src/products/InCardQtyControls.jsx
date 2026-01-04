import { useMemo } from 'react'
import { useCartDispatch, useCartState } from '../cart/CartProvider.jsx'
import { Button } from '../components/Button.jsx'
import './inCardQty.css'

export function InCardQtyControls({ product }) {
  const cartState = useCartState()
  const dispatch = useCartDispatch()

  const qty = useMemo(() => {
    if (!product) return 0
    return cartState.itemsById?.[product.id]?.qty ?? 0
  }, [cartState, product])

  const stock = product?.stock ?? 0
  const inStock = stock > 0

  if (!qty) {
    return (
      <Button
        variant="primary"
        size="sm"
        type="button"
        disabled={!inStock}
        onClick={() => dispatch({ type: 'add', product })}
      >
        Add to cart
      </Button>
    )
  }

  return (
    <div className="inCardQty">
      <button
        className="inCardQtyBtn"
        type="button"
        aria-label="Decrease quantity"
        onClick={() => dispatch({ type: 'setQty', id: product.id, qty: qty - 1 })}
      >
        −
      </button>
      <div className="inCardQtyValue" aria-label="Quantity">
        {qty}
      </div>
      <button
        className="inCardQtyBtn"
        type="button"
        aria-label="Increase quantity"
        disabled={qty >= stock}
        onClick={() => dispatch({ type: 'setQty', id: product.id, qty: qty + 1 })}
      >
        +
      </button>
    </div>
  )
}


