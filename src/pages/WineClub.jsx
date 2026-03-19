import React from "react";
import "./Wineclub.css";
import { Link } from "react-router-dom";

import Second from "../assets/wineclub/sec-bottom.jpg";
import { TiTick } from "react-icons/ti";
import Glass from "../assets/wineclub/glass.png";

export default function WineClub() {
  return (
    <>
      <div className="club-bg">
        <img src={Second} alt="" />
        <h1>Wine Club</h1>
      </div>
      <div className="club-middle">
        <div className="club-middle-left">Our mission</div>
        <div className="club-middle-right">
          <h1>
            Nestled in the heart of Sonoma Valley, Wine House is a family-owned
            vineyard where passion for winemaking meets a deep respect for the
            land.
          </h1>
        </div>
      </div>
      <div className="club-div-one">
        <div className="club-one">
          <h1>Gold Wine Club</h1>
          <p>
            Wine House is a family-owned vineyard where passion for winemaking
            meets a deep respect for the land.
          </p>
          <h2>$29/monthly</h2>
          <p>Join one of our three Wine Clubs</p>
          <Link to="/contactUs" className="contact-button">
            Join A Club
          </Link>
        </div>
        <div className="club-two">
          <h3>
            <TiTick size={30} /> 2 wine bottles of your choice
          </h3>
          <h3>
            <TiTick size={30} /> No member fees
          </h3>
          <h3>
            <TiTick size={30} />
            Testing local wines
          </h3>
          <h3>
            <TiTick size={30} /> Personal tour guides
          </h3>
        </div>
      </div>
      <div className="club-div-two">
        <div className="club-two">
          <h3>
            <TiTick size={30} /> 4 wine bottles of your choice
          </h3>
          <h3>
            <TiTick size={30} /> Wine testing
          </h3>
          <h3>
            <TiTick size={30} /> Flexible prices
          </h3>
          <h3>
            <TiTick size={30} /> Personal tour guides
          </h3>
        </div>
        <div className="club-one">
          <h1>Platinum Wine Club</h1>
          <p>
            Wine House is a family-owned vineyard where passion for winemaking
            meets a deep respect for the land.
          </p>
          <h2>$49/monthly</h2>
          <p>Join one of our three Wine Clubs</p>
          <Link to="/contactUs" className="contact-button">
            Join A Club
          </Link>
        </div>
      </div>
      <div className="club-div-three">
        <div className="club-one">
          <h1>Diamond Wine Club</h1>
          <p>
            Wine House is a family-owned vineyard where passion for winemaking
            meets a deep respect for the land.
          </p>
          <h2>$99/monthly</h2>
          <p>Join one of our three Wine Clubs</p>
          <Link to="/contactUs" className="contact-button">
            Join A Club
          </Link>
        </div>
        <div className="club-two">
          <h3>
            <TiTick size={30} /> 6 wine bottles of your choice
          </h3>
          <h3>
            <TiTick size={30} /> No member fees
          </h3>
          <h3>
            <TiTick size={30} />
            Testing local wines
          </h3>
          <h3>
            <TiTick size={30} /> Personal tour guides
          </h3>
        </div>
      </div>
      <div className="club-glass">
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
    </>
  );
}
