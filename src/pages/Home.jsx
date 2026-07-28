import { useNavigate } from 'react-router'

export function Home() {
  const navigate = useNavigate()

  return (
    <div className="home-container">
      <div className="home-hero">
        <h1>Welcome to CartPlus</h1>
        <p>Discover amazing products at unbeatable prices.</p>
        <button className="shop-now-btn" onClick={() => navigate('/shop')}>
          Shop Now
        </button>
      </div>

      <div className="home-features">
        <div className="feature-card">
          <span>🚚</span>
          <h3>Free Delivery</h3>
          <p>On all orders over $50</p>
        </div>
        <div className="feature-card">
          <span>↩️</span>
          <h3>Easy Returns</h3>
          <p>30-day return policy</p>
        </div>
        <div className="feature-card">
          <span>🔒</span>
          <h3>Secure Payment</h3>
          <p>Your data is safe with us</p>
        </div>
      </div>
    </div>
  )
}