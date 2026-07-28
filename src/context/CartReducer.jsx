export function CartReducer(state, action) {
  const cartItems = state.cartItems || []

  switch (action.type) {
    case "ADD_TO_CART": {
      const item = action.payload

      const existingItem = cartItems.find(
        (cartItem) => cartItem.id === item.id
      )

      if (existingItem) {
        return {
          ...state,
          cartItems: cartItems.map((cartItem) =>
            cartItem.id === item.id
              ? { ...cartItem, quantity: cartItem.quantity + 1 }
              : cartItem
          ),
        }
      }

      return {
        ...state,
        cartItems: [...cartItems, { ...item, quantity: 1 }],
      }
    }

    case "INCREMENT": {
      return {
        ...state,
        cartItems: cartItems.map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity + 1 }
            : item
        ),
      }
    }

    case "DECREMENT": {
      return {
        ...state,
        cartItems: cartItems
          .map((item) =>
            item.id === action.payload
              ? { ...item, quantity: item.quantity - 1 }
              : item
          )
          .filter((item) => item.quantity > 0),
      }
    }

    case "REMOVE_FROM_CART": {
      return {
        ...state,
        cartItems: cartItems.filter(
          (item) => item.id !== action.payload
        ),
      }
    }

    default:
      return state
  }
}