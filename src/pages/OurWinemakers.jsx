import React from "react";
import "./Winemakers.css";
import productContext from "../context/product/productContext";
import { Link } from "react-router-dom";
import { useContext } from "react";

import Sunset from "../assets/winemakers/sunset.jpg";
import Maker1 from "../assets/winemakers/maker-one.jpg";
import Maker2 from "../assets/winemakers/maker-two.jpg";
import Maker3 from "../assets/winemakers/maker-three.jpg";
import Maker4 from "../assets/winemakers/maker-four.jpg";
import Maker5 from "../assets/winemakers/maker-five.jpg";
import Maker6 from "../assets/winemakers/maker-six.jpg";
import Explore from "../assets/winemakers/explore.jpg";

export default function OurWinemakers() {
  const { products } = useContext(productContext);
  if (!products) return <h2>Loading...</h2>;

  const featured = products.splice(78, 4);

  return (
    <>
      <div className="maker-main">
        <img src={Sunset} alt="" />
        <div className="maker-main-head">
          <h1>Our Winemakers</h1>
        </div>
      </div>
      <div className="winemaker-about">
        <div className="left-maker-about">About Us</div>
        <div className="right-maker-about">
          <h1>
            Wine House is a family-owned vineyard where passion for winemaking
            meets a deep respect for the land.
          </h1>
        </div>
      </div>
      <div className="winemaker-card">
        <div className="maker-card">
          <img src={Maker1} alt="" />
          <h2>Maurizzia Calzoni</h2>
          <p>Winemaker</p>
        </div>
        <div className="maker-card">
          <img src={Maker2} alt="" />
          <h2>Peter Calzoni</h2>
          <p>Winemaker</p>
        </div>
        <div className="maker-card">
          <img src={Maker3} alt="" />
          <h2>Maria Lipshutz</h2>
          <p>Winemaker</p>
        </div>
        <div className="maker-card">
          <img src={Maker4} alt="" />
          <h2>Butch Crone</h2>
          <p>Winemaker</p>
        </div>
        <div className="maker-card">
          <img src={Maker5} alt="" />
          <h2>Raina Calzoni</h2>
          <p>Winemaker</p>
        </div>
        <div className="maker-card">
          <img src={Maker6} alt="" />
          <h2>Zain Saris</h2>
          <p>Winemaker</p>
        </div>
      </div>
      <div className="home-products">
        <div className="product-heading">
          <h1>Products</h1>
          <p>
            For each project we establish relationships with partners who we
            know will help us.
          </p>
        </div>
        <div className="product-grid">
          {featured.map((p) => (
            <Link
              key={p.id}
              to={`/shopdetails/${p.id}`}
              className="product-link">
              <div className="product-card">
                <img src={p.image} alt={p.wine} />
                <h3>{p.wine}</h3>
                <p>{p.winery}</p>
                <p>$ {p.price} USD</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div className="explore">
        <div className="left-explore">
          <p>Our Products</p>
          <h1>
            Our vineyard produces wines with a respect for tradition and a
            passion for innovation. Crafted to delight every palate.
          </h1>
        </div>
        <div className="right-explore">
          <p>Born in Sun-kissed vineyards</p>
          <img src={Explore} alt="" />
        </div>
      </div>
    </>
  );
}
