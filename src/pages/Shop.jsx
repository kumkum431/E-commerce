import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "./Shop.css";

import Wine from "../assets/shop/ol-img-one.jpg";
import productContext from "../context/product/productContext";

export default function Shop() {
  let { categories, handleCategoryWiseProducts, filteredProducts } =
    useContext(productContext);

  return (
    <>
      <div className="shop-bg">
        <img src={Wine} alt="" />
        <div className="shop-heead">
          <h1>Shop</h1>
          <p>
            Nestled in the rolling hills of Sonoma Valley, our family-owned
            vineyard produces exceptional wines with a deep respect for
            tradition.
          </p>
          <div className="categories-container">
            {categories.map((category, index) => (
              <div
                key={index}
                className="category"
                onClick={() => handleCategoryWiseProducts(category)}>
                {category}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="products-container">
        {filteredProducts && filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Link key={product.id} to={`/shop/${product.id}`}>
              <div key={product.id} className="shop-product-card">
                <img src={product.image} alt={product.wine} />
                <div className="card-info">
                  <h3>{product.wine}</h3>

                  <h3>${product.price}</h3>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <p className="no-products">Loading</p>
        )}
      </div>
    </>
  );
}
