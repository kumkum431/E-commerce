import React, { useContext } from "react";
import cartContext from "../context/cart/cartContext";
import "./Cart.css";
import { IoCartOutline } from "react-icons/io5";

export default function Cart() {
  const {
    cartItems,
    handleAddToCart,
    handleRemoveFromCart,
    handleDecreaseQuantity,
  } = useContext(cartContext);

  if (cartItems.length === 0) {
    return (
      <div className="empty">
        <IoCartOutline size={60} />
        <h2>Your cart is empty!</h2>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Your Shopping Cart</h2>
      {cartItems.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.wine} className="cart-img" />
          <div className="cart-details">
            <h3>{item.wine}</h3>
            <p>Category: {item.category}</p>
            <p>Price: ${item.price}</p>
            <div className="quantity-control">
              <button onClick={() => handleDecreaseQuantity(item.id)}>-</button>
              <span>{item.quantity}</span>
              <button onClick={() => handleAddToCart(item)}>+</button>
            </div>
            <button
              className="remove-btn"
              onClick={() => handleRemoveFromCart(item.id)}>
              Remove
            </button>
          </div>
        </div>
      ))}

      <hr />
      <h3 className="total">
        Total: $
        {cartItems.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        )}
      </h3>
    </div>
  );
}
