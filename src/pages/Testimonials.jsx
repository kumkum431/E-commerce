import React from "react";
import "./Testimonials.css";

import Vineyard from "../assets/testimonials/vineyard.jpg";
import { TiLocationArrow } from "react-icons/ti";

export default function Testimonials() {
  return (
    <>
      <div className="testimonial-bg">
        <img src={Vineyard} alt="" />
        <div className="testi-head">
          <h1>Customer Testimonials</h1>
          <p>
            Our vineyard produces wines with a respect for tradition and a
            passion <br />
            for innovation. Crafted to delight every palate.
          </p>
        </div>
      </div>
      <div className="testimonials">
        <div className="testi-card">
          <p>22 / 10 / 2024</p>
          <h2>
            "The wines are exceptional, and the vineyard tours are
            unforgettable. The staff at Wine House made us feel like family!"
          </h2>
          <h4>– Sarah T., Napa, CA</h4>
        </div>
        <div className="testi-card">
          <p>20 / 10 / 2024</p>
          <h2>
            "Blush & Bloom Rosé is my new favorite! It’s the perfect balance of
            fruity and refreshing. Highly recommend."
          </h2>
          <h4>– Alex R., Seattle, WA</h4>
        </div>
        <div className="testi-card">
          <p>18 / 06 / 2024</p>
          <h2>
            "We hosted a private event here, and it was magical. The setting,
            the wines, and the hospitality were top-notch."
          </h2>
          <h4>– Jessica M., San Francisco, CA</h4>
        </div>
        <div className="testi-card">
          <p>11 / 06 / 2024</p>
          <h2>
            "I’ve been a wine club member for a year, and every shipment feels
            like a gift. The exclusive bottles are amazing!"
          </h2>
          <h4>– Daniel K., Austin, TX</h4>
        </div>
        <div className="testi-card">
          <p>21 / 05 / 2024</p>
          <h2>
            "The guided tour was such a unique experience. Learning about the
            sustainable practices while sipping wine was incredible."
          </h2>
          <h4>– Emily H., Portland, OR</h4>
        </div>
        <div className="testi-card">
          <p>04 / 03 / 2024</p>
          <h2>
            "The Chardonnay was divine, and the charcuterie pairing elevated the
            tasting. Can’t wait to visit again!"
          </h2>
          <h4>– Michael P., Los Angeles, CA</h4>
        </div>
      </div>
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
