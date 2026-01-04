import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { CART_STORAGE_KEY, cartReducer, getInitialCartState } from './cartReducer.js'

const CartStateContext = createContext(null)
const CartDispatchContext = createContext(null)

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, getInitialCartState)

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state))
    } catch {
      // ignore persistence failures
    }
  }, [state])

  const memoState = useMemo(() => state, [state])

  return (
    <CartDispatchContext.Provider value={dispatch}>
      <CartStateContext.Provider value={memoState}>{children}</CartStateContext.Provider>
    </CartDispatchContext.Provider>
  )
}

export function useCartState() {
  const ctx = useContext(CartStateContext)
  if (!ctx) throw new Error('useCartState must be used within CartProvider')
  return ctx
}

export function useCartDispatch() {
  const ctx = useContext(CartDispatchContext)
  if (!ctx) throw new Error('useCartDispatch must be used within CartProvider')
  return ctx
}


