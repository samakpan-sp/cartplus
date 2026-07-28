import { useCart } from "../context/useCart";
// import "../App.css";

export function Carts() {
  const { state, dispatch } = useCart();

  // ✅ SAFE fallback (prevents crash)
  const cartItems = state?.cartItems || [];

  // ✅ SAFE total calculation
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <title>cartplus: cart</title>
      
      <div className="cart-container">
        <h2>Your Cart</h2>

        {cartItems.length === 0 ? (
          <p>Cart is empty</p>
        ) : (
          <>
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                
                {/* ✅ SAFE image */}
                <img src={item.image} alt={item.title} />

                <div>
                  <h4>{item.title}</h4>
                  <p>${item.price}</p>

                  <div className="controls">
                    
                    {/* ➖ DECREMENT */}
                    <button
                      onClick={() =>
                        dispatch({ type: "DECREMENT", payload: item.id })
                      }
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    {/* ➕ INCREMENT (correct action) */}
                    <button
                      onClick={() =>
                        dispatch({ type: "INCREMENT", payload: item.id })
                      }
                    >
                      +
                    </button>
                  </div>

                  {/* ❌ REMOVE */}
                  <button
                    className="remove"
                    onClick={() =>
                      dispatch({
                        type: "REMOVE_FROM_CART",
                        payload: item.id,
                      })
                    }
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            {/* 💰 TOTAL */}
            <h3>Total: ${total.toFixed(2)}</h3>
          </>
        )}
      </div>
    </>
  );
}