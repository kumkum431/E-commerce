import React from "react";
import { Route, Routes } from "react-router-dom";
import Home from "./Home";
import AboutUs from "./AboutUs.jsx";
import ContactUs from "./ContactUs.jsx";
import Faq from "./FAQ.jsx";
import Awards from "./OurAwards.jsx";
import Story from "./OurStory.jsx";
import Winemakers from "./OurWinemakers.jsx";
import Shop from "./Shop.jsx";
import ShopDetails from "./ShopDetails.jsx";
import Cart from "./Cart.jsx";
import Testimonials from "./Testimonials.jsx";
import WineClub from "./WineClub.jsx";

export default function Routing() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="aboutUs" element={<AboutUs />} />
      <Route path="contactUs" element={<ContactUs />} />
      <Route path="faq" element={<Faq />} />
      <Route path="awards" element={<Awards />} />
      <Route path="story" element={<Story />} />
      <Route path="wineMakers" element={<Winemakers />} />
      <Route path="shop" element={<Shop />} />
      <Route path="shop/:id" element={<ShopDetails />} />{" "}
      <Route path="cart" element={<Cart />} />
      <Route path="testimonials" element={<Testimonials />} />
      <Route path="wineClub" element={<WineClub />} />
    </Routes>
  );
}
