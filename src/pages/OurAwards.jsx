import React from "react";
import "./Awards.css";

import Awards from "../assets/awards/award-bg.jpg";
import One from "../assets/awards/one.jpg";
import Two from "../assets/awards/two.jpg";
import Three from "../assets/awards/three.jpg";
import Four from "../assets/awards/four.jpg";
import Five from "../assets/awards/five.jpg";

export default function OurAwards() {
  return (
    <>
      <div className="awards-container">
        <img src={Awards} alt="" />
        <div className="award-head">
          <h1>Our Awards</h1>
        </div>
      </div>
      <div className="awards-main">
        <div className="awards">Awards</div>
        <div className="about-awards">
          <h1>
            Wine House is a family-owned vineyard where passion for winemaking
            meets a deep respect for the land.
          </h1>
          <div className="awards-card">
            <div className="award-card">
              <h1>2022</h1>
              <h3>International Wine Challenge</h3>
              <p>
                There are many different wine awards that are given out each
                year. These awards are given to wines that have excelled in
                various categories.
              </p>
            </div>
            <div className="award-card">
              <h1>2016</h1>
              <h3>International Wine & Spirit Competition</h3>
              <p>
                There are many different wine awards that are given out each
                year. These awards are given to wines that have excelled in
                various categories.
              </p>
            </div>
            <div className="award-card">
              <h1>2013</h1>
              <h3>London Wine Competition</h3>
              <p>
                There are many different wine awards that are given out each
                year. These awards are given to wines that have excelled in
                various categories.
              </p>
            </div>
            <div className="award-card">
              <h1>2011</h1>
              <h3>London Wine Competition</h3>
              <p>
                There are many different wine awards that are given out each
                year. These awards are given to wines that have excelled in
                various categories.
              </p>
            </div>
            <div className="award-card">
              <h1>2008</h1>
              <h3>International Wine Challenge</h3>
              <p>
                There are many different wine awards that are given out each
                year. These awards are given to wines that have excelled in
                various categories.
              </p>
            </div>
            <div className="award-card">
              <h1>2005</h1>
              <h3>International Wine & Spirit Competition</h3>
              <p>
                There are many different wine awards that are given out each
                year. These awards are given to wines that have excelled in
                various categories.
              </p>
            </div>
          </div>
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
    </>
  );
}
