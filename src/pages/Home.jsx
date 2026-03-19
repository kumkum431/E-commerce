import { useContext } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import productContext from "../context/product/productContext";

import Logo from "../assets/logo.png";
import Bgvdo from "../assets/main-bg.mp4";
import One from "../assets/one.jpg";
import Two from "../assets/two.jpg";
import Three from "../assets/three.jpg";
import Four from "../assets/four.jpg";
import Five from "../assets/five.jpg";
import Explore from "../assets/explore.jpg";
import Glass from "../assets/glass.png";
import Bottle from "../assets/side-bottle.jpg";
import { TiLocationArrow } from "react-icons/ti";
import Loader from "../assets/shop/loader.gif";

export default function Home() {
  const { products } = useContext(productContext);
  if (!products)
    return (
      <div class="lds-ring">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
      </div>
    );

  const featured = products.splice(5, 4);

  return (
    <>
      <main className="container">
        <video autoPlay loop muted playsInline className="bg-video">
          <source src={Bgvdo} type="video/mp4" />
        </video>

        <div className="content">
          <img src={Logo} alt="Gran Reserva" />
          <h1>Experience the Art of Winemaking in Every Sip</h1>
          <p>
            Nestled in the rolling hills of Sonoma Valley, our family-owned
            vineyard produces exceptional wines with a deep respect for
            tradition.
          </p>
          <Link to="/aboutUs">
            {" "}
            <button>Explore Details</button>
          </Link>
        </div>
      </main>
      <br />
      <hr />
      <div className="home-about">
        <div className="left-about">
          <h3>About Us</h3>
        </div>
        <div className="right-about">
          Our family-owned vineyard produces exceptional wines with a respect
          for tradition and a passion for innovation. Our collection is crafted
          to delight every palate.
        </div>
      </div>
      <div className="gallery">
        <div className="up">
          <img src={One} />
        </div>
        <div className="down">
          <img src={Two} />
        </div>
        <div className="up">
          <img src={Three} />
        </div>
        <div className="down">
          <img src={Four} />
        </div>
        <div className="up">
          <img src={Five} />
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
      <div className="glass">
        <div className="wine-showcase">
          <h1 className="main-headline">
            Enjoy a wine tasting session, and see what makes our wines truly
            special.
          </h1>
          <div className="content-columns">
            <div className="column left-text">
              <h2>
                From bold reds to crisp whites, every wine captures the essence
                of Sonoma Valley's rich soil and sun-kissed vineyards.
              </h2>
            </div>
            <div className="column center-image">
              <img src={Glass} alt="Wine splashing into a glass" />
            </div>
            <div className="column right-text">
              <h2>We produce wines with a respect for tradition.</h2>
              <p>
                Explore our diverse Wine Range, each bottle telling the unique
                story of our land, climate, and dedication. From bold reds to
                crisp whites, every wine in the Wine Range captures the essence
                of Sonoma Valley’s rich soil and sun-kissed vineyards, ensuring
                a truly exceptional experience with every sip.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="benefits">
        <div className="left-img">
          <img src={Bottle} alt="" />
        </div>
        <div className="side">
          <div className="side-heading">
            <p>Our Benefits</p>
            <p id="benefit-p">
              Our vineyard produces wines with a respect for tradition and a
              passion for innovation.
            </p>
          </div>
          <div className="three-text">
            <div className="one">
              <h1>Exceptional Quality</h1>
              <p>
                Every bottle is crafted with meticulous attention to detail,
                from vine to glass, ensuring a premium wine experience that
                showcases the unique flavors of Sonoma Valley.
              </p>
            </div>
            <div className="two">
              <h1>Sustainable Practices</h1>
              <p>
                From organic farming methods to eco-friendly packaging, we
                believe in preserving our land for future generations.
              </p>
            </div>
            <div className="three">
              <h1>Award-Winning Wines</h1>
              <p>
                The Wine Range features wines recognized by top industry awards
                and critics..
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="black-box"></div>
      <section className="newsletter">
        <div className="overlay">
          <h2>
            Join Our <span className="highlight">Wine Community</span> and Savor
            Exclusive <span className="highlight">Updates</span>
          </h2>
          <div className="newsletter-form">
            <input type="email" placeholder="Enter your email address" />
            <button>
              <TiLocationArrow size={30} />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
