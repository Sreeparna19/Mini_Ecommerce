import { useMemo } from 'react'
import { useCartDispatch, useCartState } from './CartProvider.jsx'
import { selectCartItems, selectCartTotals } from './cartReducer.js'
import { formatCurrency } from '../utils/format.js'
import { Button } from '../components/Button.jsx'
import './cart.css'

function QtyControl({ id, qty, stock }) {
  const dispatch = useCartDispatch()
  const max = typeof stock === 'number' ? stock : 0
  return (
    <div className="qty">
      <button
        className="qtyBtn"
        type="button"
        aria-label="Decrease quantity"
        onClick={() => dispatch({ type: 'setQty', id, qty: qty - 1 })}
        disabled={qty <= 1}
      >
        −
      </button>
      <input
        className="qtyInput"
        value={qty}
        inputMode="numeric"
        onChange={(e) => dispatch({ type: 'setQty', id, qty: e.target.value })}
        aria-label="Quantity"
      />
      <button
        className="qtyBtn"
        type="button"
        aria-label="Increase quantity"
        onClick={() => dispatch({ type: 'setQty', id, qty: qty + 1 })}
        disabled={qty >= max}
      >
        +
      </button>
    </div>
  )
}

export function CartSidebar({ sticky = true }) {
  const cartState = useCartState()
  const dispatch = useCartDispatch()

  const items = useMemo(() => selectCartItems(cartState), [cartState])
  const totals = useMemo(() => selectCartTotals(cartState), [cartState])

  return (
    <aside className={`cart ${sticky ? 'cart--sticky' : ''}`.trim()}>
      <div className="cartHeader">
        <div>
          <div className="cartTitle">Cart</div>
          <div className="cartSub">
            {totals.totalItems} item{totals.totalItems === 1 ? '' : 's'}
          </div>
        </div>
        <Button variant="danger" size="sm" type="button" onClick={() => dispatch({ type: 'clear' })} disabled={!items.length}>
          Clear
        </Button>
      </div>

      {!items.length ? (
        <div className="cartEmpty">
          <div className="emptyTitle">Empty cart</div>
          <div className="emptySub">Add some products to see them here.</div>
        </div>
      ) : (
        <>
          <div className="cartList">
            {items.map((it) => (
              <div className="cartItem" key={it.id}>
                <img className="cartThumb" src={it.thumbnail} alt={it.title} loading="lazy" />
                <div className="cartItemBody">
                  <div className="cartItemTop">
                    <div className="cartItemTitle" title={it.title}>
                      {it.title}
                    </div>
                    <button className="iconBtn" type="button" aria-label="Remove" onClick={() => dispatch({ type: 'remove', id: it.id })}>
                      ✕
                    </button>
                  </div>
                  <div className="cartItemMeta">
                    <span className="mutedText">{formatCurrency(it.price)}</span>
                    <span className="mutedText">Max: {it.stock}</span>
                  </div>
                  <div className="cartItemBottom">
                    <QtyControl id={it.id} qty={it.qty} stock={it.stock} />
                    <div className="cartLineTotal">{formatCurrency(it.qty * it.price)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="cartFooter">
            <div className="cartTotalRow">
              <span className="mutedText">Total</span>
              <span className="cartTotal">{formatCurrency(totals.totalPrice)}</span>
            </div>
          </div>
        </>
      )}
    </aside>
  )
}


