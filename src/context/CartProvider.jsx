import { useReducer, useEffect } from "react";
import { CartReducer } from "./CartReducer";
import { initialState } from "./initialState";
import { CartContext } from "./CartContext"; // ✅ import from new file

const getInitialState = () => {
  const saved = localStorage.getItem("cart");
  return saved ? JSON.parse(saved) : initialState;
};

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(
    CartReducer,
    {},
    getInitialState
  );

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state));
  }, [state]);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
}