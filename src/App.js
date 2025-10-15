import React, { useReducer, useMemo, useCallback, useRef } from "react";
import "./App.css";

// Sample products
const PRODUCTS = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Phone", price: 20000 },
  { id: 3, name: "Headphones", price: 2000 },
  { id: 4, name: "Keyboard", price: 1500 },
];

// Reducer for cart management
function cartReducer(state, action) {
  switch (action.type) {
    case "ADD_ITEM": {
      const existingItem = state.find((item) => item.id === action.payload.id);
      if (existingItem) {
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }
      return [...state, { ...action.payload, qty: 1 }];
    }

    case "REMOVE_ITEM":
      return state
        .map((item) =>
          item.id === action.payload
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0);

    case "CLEAR_CART":
      return [];

    default:
      return state;
  }
}

export default function ShoppingCartApp() {
  const [cart, dispatch] = useReducer(cartReducer, []);
  const checkoutRef = useRef(0);

  // Add/Remove item handlers
  const addToCart = useCallback(
    (product) => dispatch({ type: "ADD_ITEM", payload: product }),
    []
  );

  const removeFromCart = useCallback(
    (id) => dispatch({ type: "REMOVE_ITEM", payload: id }),
    []
  );

  // Calculate total and discount only when cart changes
  const { total, discount, finalTotal } = useMemo(() => {
    const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = total > 50000 ? total * 0.1 : total > 20000 ? total * 0.05 : 0;
    return { total, discount, finalTotal: total - discount };
  }, [cart]);

  // Checkout button (tracked via useRef)
  const handleCheckout = useCallback(() => {
    checkoutRef.current += 1;
    alert(`Checkout clicked ${checkoutRef.current} times!`);
  }, []);

  return (
    <div className="shopping-cart">
      <h1>🛍️ Shopping Cart</h1>

      <div className="products">
        {PRODUCTS.map((product) => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p>₹{product.price}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <h2>🧺 Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <ul className="cart-list">
          {cart.map((item) => (
            <li key={item.id}>
              <span>
                {item.name} x {item.qty}
              </span>
              <div>
                <button onClick={() => addToCart(item)}>+</button>
                <button onClick={() => removeFromCart(item.id)}>-</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="totals">
        <p>Total: ₹{total.toFixed(2)}</p>
        <p>Discount: ₹{discount.toFixed(2)}</p>
        <h3>Final Total: ₹{finalTotal.toFixed(2)}</h3>
      </div>

      <div className="cart-actions">
        <button onClick={() => dispatch({ type: "CLEAR_CART" })}>Clear Cart</button>
        <button onClick={handleCheckout}>Checkout</button>
      </div>
    </div>
  );
}
