import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";

const images = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80",
  "https://img.freepik.com/free-photo/muscular-car-service-worker-repairing-vehicle_146671-19605.jpg?semt=ais_hybrid&w=740&q=80",
  "https://5.imimg.com/data5/SELLER/Default/2024/6/429178565/EC/FF/DY/76226430/electrician-services.jpeg",
  "https://t4.ftcdn.net/jpg/01/99/81/11/360_F_199811106_Td5Yi9Jbua2w3pUslZoK8EpUxFlPISvc.jpg"
];

const HeroWithFadeSlider = () => {
  const [index, setIndex] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeOut(true);
      setTimeout(() => {
        setIndex((prev) => (prev + 1) % images.length);
        setFadeOut(false);
      }, 950);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[100vh] flex items-center px-6 -pt-22 text-slate-900 antialiased overflow-hidden">
      {/* Background Image Layer */}
      <div
        className={`absolute inset-0 bg-cover bg-center -z-10 transition-opacity duration-[1500ms] ease-in-out ${
          fadeOut ? "opacity-0" : "opacity-100"
        }`}
        style={{ backgroundImage: `url('${images[index]}')` }}
      />
      
      {/* Premium Warm Yellow & White Gradient Overlay Stack */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/80 via-amber-50/70 to-amber-100/50 -z-10" />
      <div className="absolute inset-0 bg-amber-950/5 -z-10" />

      {/* Main Content Container */}
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between z-10">
        <div class="w-full md:w-3/5 text-center md:text-left p-4">
          
          {/* Tagline Badge */}
          <span className="inline-block text-amber-600 font-bold text-xs tracking-widest uppercase mb-3">
            Premium Local Services
          </span>
          
          {/* Title Header */}
          <h2 className="text-5xl md:text-6xl font-black leading-tight tracking-tight mb-6 text-slate-900">
            Redefine <span className="text-amber-500 bg-clip-text">Comfort</span> <br />
            with Modern Living
          </h2>
          
          {/* Paragraph Body */}
          <p className="text-slate-600 text-lg mb-8 max-w-xl leading-relaxed font-medium">
            Discover verified professionals and trusted local support that elevate your space with elegance, warmth, and seamless execution.
          </p>
          
          {/* Static Button Links Stack */}
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <button className="bg-slate-900 hover:bg-amber-500 text-white hover:text-slate-950 px-8 py-3.5 rounded-2xl font-bold tracking-wide transition-all duration-300 shadow-md shadow-slate-900/10 cursor-pointer">
              Explore Services
            </button>
            <button className="bg-white/80 backdrop-blur-xs border border-slate-200 hover:border-amber-500 text-slate-700 hover:text-slate-900 px-8 py-3.5 rounded-2xl font-bold tracking-wide transition-all duration-300 shadow-xs cursor-pointer">
              Learn More
            </button>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroWithFadeSlider;
