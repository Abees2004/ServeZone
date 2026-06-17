import React from "react";
import Navbar from "../../../Component/Navbar";
import HeroWithSlider from "./Components/HeroWithSlider"
import CategoriesSection from "./Components/CategoriesSection"
import Footer from "../../../Component/Footer";
import { useSelector } from "react-redux";


function Homepage() {

  return (
    <div className="w-full relative text-gray-900">
      <Navbar />
      <HeroWithSlider />
      {/* <CategoriesSection /> */}
      <Footer />
    </div>
  );
}

export default Homepage;
