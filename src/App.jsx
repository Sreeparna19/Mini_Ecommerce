import './App.css'
import { memo } from 'react'
import { useCartState } from './cart/CartProvider.jsx'
import { selectCartTotals } from './cart/cartReducer.js'
import { useHashRoute } from './router/useHashRoute.js'
import { ProductsPage } from './pages/ProductsPage.jsx'
import { CartPage } from './pages/CartPage.jsx'
import './pages/pages.css'

const Header = memo(function Header({ activePath, onNavigate, cartCount }) {
  return (
    <div className="topbar">
      <div className="brand">
        <div className="brandTitle">E‑Commerce</div>
        
      </div>
      <nav className="nav" aria-label="Primary">
        <button
          className={`navLink ${activePath === '/products' ? 'navLink--active' : ''}`.trim()}
          type="button"
          onClick={() => onNavigate('/products')}
        >
          Products
        </button>
        <button
          className={`navLink ${activePath === '/cart' ? 'navLink--active' : ''}`.trim()}
          type="button"
          onClick={() => onNavigate('/cart')}
        >
          Cart <span className="navBadge">{cartCount}</span>
        </button>
      </nav>
    </div>
  )
})

function App() {
  const { path, navigate } = useHashRoute()
  const cartState = useCartState()
  const { totalItems } = selectCartTotals(cartState)
  const activePath = path === '/cart' ? '/cart' : '/products'

  return (
    <div className="app">
      <Header activePath={activePath} onNavigate={navigate} cartCount={totalItems} />
      {activePath === '/cart' ? <CartPage /> : <ProductsPage />}
    </div>
  )
}

export default App
