import React from "react";
import "./Contact.css";

import Bg from "../assets/contact/sec-bottom.jpg";

export default function ContactUs() {
  return (
    <>
      <div className="contact-bg">
        <img src={Bg} alt="" />
        <div className="contact">
          <h1>Contact Us</h1>
          <p>Fill out the form below and we will get in touch shortly.</p>
          <form>
            <input type="text" placeholder="First Name*" required />
            <input type="text" placeholder="Last Name*" required />
            <input type="email" placeholder="Email*" required />
            <input type="text" placeholder="Subject*" required />
            <textarea placeholder="Message*" required></textarea>
            <button type="submit">Submit</button>
          </form>
        </div>
      </div>
      <div className="contact-info">
        <div className="info-one">Location</div>
        <div className="info-two">
          <h2>Gran Reserva</h2>
          <p>Rome,Italy</p>
        </div>
        <div className="info-three">
          <h2>Connect</h2>
          <p>
            Via del Conservatorio 58 - Rome
            <br /> example@mail.com <br />
            +1 212 425 8617
          </p>
        </div>
        <div className="info-four">
          <h2>Opening Hours</h2>
          <p>
            Monday – Friday 09:00 – 22:00 <br />
            Saturday 09:00 – 17:00
          </p>
        </div>
      </div>
    </>
  );
}
