import { memo } from 'react'
import { CartSidebar } from '../cart/CartSidebar.jsx'
import { Button } from '../components/Button.jsx'
import { useHashRoute } from '../router/useHashRoute.js'
import './pages.css'

export const CartPage = memo(function CartPage() {
  const { navigate } = useHashRoute()

  return (
    <div className="page cartPage">
      <div className="pageHeader">
        <div>
          <div className="pageTitle">Your cart</div>
          <div className="pageSub">Review items and update quantities.</div>
        </div>
        <Button variant="ghost" type="button" onClick={() => navigate('/products')}>
          Continue shopping
        </Button>
      </div>

      <div className="cartPageWrap">
        <CartSidebar sticky={false} />
      </div>
    </div>
  )
})


