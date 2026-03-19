import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import CartState from "./context/cart/CartState.jsx";
import ProductState from "./context/product/ProductState.jsx";

createRoot(document.getElementById("root")).render(
  <CartState>
    <ProductState>
      <App />
    </ProductState>
  </CartState>
);