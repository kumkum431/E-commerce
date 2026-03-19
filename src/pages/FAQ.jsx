import React from "react";
import "./Faq.css";

import Second from "../assets/faq/sec-bottom.jpg";
import Aboutfoot from "../assets/faq/about-foot.mp4";

export default function FAQ() {
  return (
    <>
      <div className="faq-bg">
        <img src={Second} alt="" />
        <h1>FAQ</h1>
      </div>
      <div className="questions">
        <div className="ques-card">
          <h2>What are your tasting room hours?</h2>
        </div>
        <div className="ques-card">
          <h2>Do you offer a membership or a wine club?</h2>
        </div>
        <div className="ques-card">
          <h2>Do you offer tours of the vineyard?</h2>
        </div>
        <div className="ques-card">
          <h2>Are your wines available for purchase online?</h2>
        </div>
        <div className="ques-card">
          <h2>How should I store my Gran Reserva wines?</h2>
        </div>
        <div className="ques-card">
          <h2>Do you offer food pairings with your tastings?</h2>
        </div>
        <div className="ques-card">
          <h2>Do I need to make a reservation for tasting or tour?</h2>
        </div>
        <div className="ques-card">
          <h2>Are children or non-drinker are welcomed at the winery?</h2>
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
