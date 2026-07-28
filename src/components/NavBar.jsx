import { useNavigate } from 'react-router'
import { useCart } from '../context/useCart'

export function NavBar() {
  const navigate = useNavigate()
  const { state } = useCart()

  const totalItems = (state?.cartItems || []).reduce(
    (sum, item) => sum + item.quantity,
    0
  )

  return (
    <nav>
      <h2>CartPlus</h2>

      <div className="nav-links">
        <button onClick={() => navigate('/')}>Home</button>
        <button onClick={() => navigate('/shop')}>Shop</button>
        <button className="cart-btn" onClick={() => navigate('/cart')}>
          Cart
          {totalItems > 0 && (
            <span className="cart-badge">{totalItems}</span>
          )}
        </button>
      </div>
    </nav>
  )
}