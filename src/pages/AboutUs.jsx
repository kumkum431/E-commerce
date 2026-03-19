import React from "react";
import "./AboutUs.css";

import Vineyard from "../assets/about/vineyard.jpg";
import Olone from "../assets/about/ol-img-one.jpg";
import Oltwo from "../assets/about/ol-img-two.jpg";
import Glass from "../assets/glass.png";
import Aboutfoot from "../assets/about/about-foot.mp4";

export default function AboutUs() {
  return (
    <>
      <div className="about-container">
        <img src={Vineyard} alt="" />
        <div className="about">
          <h1>About Us</h1>
          <p>
            Our vineyard produces wines with a respect for tradition and a{" "}
            <br /> passion for innovation. Crafted to delight every palate.
          </p>
        </div>
      </div>
      <div className="black-ol">
        <div className="overlap">
          <div className="ol-one">
            <img src={Olone} alt="" />
          </div>
          <div className="ol-two">
            <img src={Oltwo} alt="" />
            <div className="ol-side-div">
              <h1>Wines made with a respect for tradition</h1>
              <p>
                Explore our Wine Range, each bottle telling the unique story of
                our land, climate, and dedication. From reds to whites, every
                wine in the Wine Range captures the essence of Sonoma Valley's
                soil and sun-kissed vineyards.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="ab-wine-showcase">
        <h1 className="ab-main-headline">
          Enjoy a wine tasting session, and see what makes our wines truly
          special.
        </h1>
        <div className="ab-content-columns">
          <div className="ab-column ab-left-text">
            <h2>
              From bold reds to crisp whites, every wine captures the essence of
              Sonoma Valley's rich soil and sun-kissed vineyards.
            </h2>
          </div>
          <div className="ab-column ab-center-image">
            <img src={Glass} alt="Wine splashing into a glass" />
          </div>
          <div className="ab-column ab-right-text">
            <h2>We produce wines with a respect for tradition.</h2>
            <p>
              Explore our diverse Wine Range, each bottle telling the unique
              story of our land, climate, and dedication. From bold reds to
              crisp whites, every wine in the Wine Range captures the essence of
              Sonoma Valley’s rich soil and sun-kissed vineyards, ensuring a
              truly exceptional experience with every sip.
            </p>
          </div>
        </div>
      </div>
      <div className="about-about">
        <div className="about-left-about">
          <p>About Us</p>
        </div>
        <div className="about-right-about">
          Our family-owned vineyard produces exceptional wines with a respect
          for tradition and a passion for innovation. Our collection is crafted
          to delight every palate.
        </div>
      </div>
      <div className="about-foot">
        <video autoPlay loop muted playsInline>
          <source src={Aboutfoot} type="video/mp4" />
        </video>
      </div>
    </>
  );
}
