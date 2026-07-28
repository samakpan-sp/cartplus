import { useCart } from "../context/useCart"

export function ProductCard({ item }) {
  const { dispatch } = useCart()

  return (
    <div className="product-card">
      <img src={item.image} alt={item.title} />

      <h3>{item.title}</h3>
      <p>${item.price}</p>

      <button
        className="addToCartBtn"
        onClick={() =>
          dispatch({ type: "ADD_TO_CART", payload: item })
        }
      >
        Add To Cart
      </button>
    </div>
  )
}