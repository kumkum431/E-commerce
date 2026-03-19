import React from "react";
import "./OurStory.css";

import Second from "../assets/story/sec-bottom.jpg";
import Image from "../assets/story/ol-img-one.jpg";
import Bottle from "../assets/story/side-bottle.jpg";
import Yard from "../assets/story/vineyard.jpg";
import { TiLocationArrow } from "react-icons/ti";

export default function OurStory() {
  return (
    <>
      <div className="story-container">
        <img src={Second} alt="" />
        <h1>Our Story</h1>
      </div>
      <div className="story-middle">
        <div className="middle-left">Our mission</div>
        <div className="middle-right">
          <h1>
            Nestled in the heart of Sonoma Valley, Wine House is a family-owned
            vineyard where passion for winemaking meets a deep respect for the
            land.
          </h1>
        </div>
      </div>
      <div className="only-img">
        <img src={Image} alt="" />
      </div>
      <div className="benefits">
        <div className="left-img">
          <img src={Bottle} alt="" />
        </div>
        <div className="side">
          <div className="side-heading">
            <p>Our Benefits</p>
            <h1>
              Our vineyard produces wines with a respect for tradition and a
              passion for innovation.
            </h1>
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
      <div className="story-vineyard">
        <div className="left-yard">
          <p>A Community of Wine Lovers</p>
          <h1>Wine House isn’t just a vineyard—it’s a gathering place.</h1>
          <p>
            From intimate tastings and vineyard tours to community events and
            educational workshops, we invite you to experience the magic of
            winemaking firsthand. Whether you’re a seasoned connoisseur or just
            beginning your wine journey, Wine House is here to welcome you into
            our story.
          </p>
        </div>
        <div className="right-yard">
          <img src={Yard} alt="" />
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
