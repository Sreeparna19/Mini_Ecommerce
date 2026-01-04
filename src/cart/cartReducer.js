export const CART_STORAGE_KEY = 'mini-ecommerce.cart.v1'

function clampQty(qty, stock) {
  const n = Number(qty)
  if (!Number.isFinite(n)) return 0
  const max = typeof stock === 'number' && stock >= 0 ? stock : 0
  return Math.max(0, Math.min(max, Math.floor(n)))
}

export function getInitialCartState() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return { itemsById: {} }
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return { itemsById: {} }
    const itemsById = parsed.itemsById && typeof parsed.itemsById === 'object' ? parsed.itemsById : {}
    return { itemsById }
  } catch {
    return { itemsById: {} }
  }
}

export function cartReducer(state, action) {
  switch (action.type) {
    case 'add': {
      const product = action.product
      if (!product || typeof product.id !== 'number') return state
      const existing = state.itemsById[product.id]
      const currentQty = existing?.qty ?? 0
      const nextQty = clampQty(currentQty + 1, product.stock)
      if (nextQty <= 0) return state
      return {
        ...state,
        itemsById: {
          ...state.itemsById,
          [product.id]: {
            id: product.id,
            title: product.title,
            price: product.price,
            category: product.category,
            stock: product.stock,
            thumbnail: product.thumbnail,
            qty: nextQty,
          },
        },
      }
    }
    case 'setQty': {
      const id = action.id
      const existing = state.itemsById[id]
      if (!existing) return state
      const nextQty = clampQty(action.qty, existing.stock)
      if (nextQty <= 0) {
        const { [id]: _, ...rest } = state.itemsById
        return { ...state, itemsById: rest }
      }
      return {
        ...state,
        itemsById: {
          ...state.itemsById,
          [id]: { ...existing, qty: nextQty },
        },
      }
    }
    case 'remove': {
      const id = action.id
      if (!state.itemsById[id]) return state
      const { [id]: _, ...rest } = state.itemsById
      return { ...state, itemsById: rest }
    }
    case 'clear': {
      return { ...state, itemsById: {} }
    }
    default:
      return state
  }
}

export function selectCartItems(state) {
  return Object.values(state.itemsById)
}

export function selectCartTotals(state) {
  const items = selectCartItems(state)
  const totalItems = items.reduce((sum, it) => sum + it.qty, 0)
  const totalPrice = items.reduce((sum, it) => sum + it.qty * it.price, 0)
  return { totalItems, totalPrice }
}


