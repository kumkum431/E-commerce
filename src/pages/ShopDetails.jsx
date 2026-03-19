import React, { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import cartContext from "../context/cart/cartContext";
import "./ShopDetails.css";

import Detailsbg from "../assets/shopdetails/ol-img-one.jpg";
import productContext from "../context/product/productContext";

export default function ShopDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products } = useContext(productContext);
  const { handleAddToCart } = useContext(cartContext); // ✅ get add function

  const product = products?.find((p) => String(p.id) === id);

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="shopdetail-bg">
      <img src={Detailsbg} alt="background" />
      <div className="div-1">
        <div className="detail-1">
          <img src={product.image} alt={product.wine} />
        </div>
        <div className="detail-2">
          <h4>{product.category}</h4>
          <h2>{product.wine}</h2>
          <hr />
          <br />
          <p>
            Each wine in our collection is thoughtfully crafted to reflect the
            unique character of our vineyards and the artistry of winemaking.
            From bold reds to crisp whites, refreshing rosés, and celebratory
            sparkling wines, our range offers something for every palate and
            occasion. With carefully selected grapes and sustainable practices,
            every bottle delivers exceptional quality and a true taste of Sonoma
            Valley’s terroir. Whether you're hosting a dinner, toasting a
            milestone, or simply unwinding, our wines are the perfect companion
            to life’s moments.
          </p>
          <h3>${product.price} USD</h3>
          <hr />
          <br />

          {/* ✅ Add to Cart Button */}
          <button className="add" onClick={() => handleAddToCart(product)}>
            Add To Cart
          </button>

          <button onClick={() => navigate("/shop")}>← Back to Shop</button>
        </div>
      </div>
    </div>
  );
}
