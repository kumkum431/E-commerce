import React, { useState } from "react";
import cartContext from "./cartContext";

export default function CartState({ children }) {
  const [cartItems, setCartItems] = useState([]);

  // 🔹 Add to cart
  function handleAddToCart(item) {
    const productExist = cartItems.find((product) => product.id === item.id);

    if (productExist) {
      setCartItems(
        cartItems.map((product) =>
          product.id === item.id
            ? { ...product, quantity: product.quantity + 1 }
            : product
        )
      );
    } else {
      setCartItems([...cartItems, { ...item, quantity: 1 }]);
    }
  }

  // 🔹 Remove from cart (poora product hatao)
  function handleRemoveFromCart(id) {
    setCartItems(cartItems.filter((product) => product.id !== id));
  }

  // 🔹 Decrease quantity (agar quantity 1 ho → remove product)
  function handleDecreaseQuantity(id) {
    const productExist = cartItems.find((product) => product.id === id);

    if (productExist.quantity === 1) {
      setCartItems(cartItems.filter((product) => product.id !== id));
    } else {
      setCartItems(
        cartItems.map((product) =>
          product.id === id
            ? { ...product, quantity: product.quantity - 1 }
            : product
        )
      );
    }
  }

  return (
    <cartContext.Provider
      value={{
        cartItems,
        handleAddToCart,
        handleRemoveFromCart,
        handleDecreaseQuantity,
      }}>
      {children}
    </cartContext.Provider>
  );
}
