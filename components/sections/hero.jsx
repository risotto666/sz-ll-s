"use client";

import { useState, useEffect } from "react";
import { Phone } from "lucide-react";

export default function Hero({ onBook }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [prevImageIndex, setPrevImageIndex] = useState(0);

  const PHONE_NUMBER = "+36301234567";

  const images = [
    "/modern-apartment-living-room-with-warm-lighting.jpg",
    "/modern-apartment-living-room.png",
    "/modern-bedroom-with-comfortable-bed.jpg",
    "/modern-bathroom-with-shower.png",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setPrevImageIndex(imageIndex);
      setImageIndex((prev) => (prev + 1) % images.length);
    }, 4000); // 4 másodpercenként vált
    return () => clearInterval(interval);
  }, [imageIndex]);

  return (
    <section id="hero" className="relative w-full h-screen overflow-hidden">
      {/* Képek lassú fade effektel */}
      <div className="absolute inset-0">
        <img
          key={prevImageIndex}
          src={images[prevImageIndex]}
          alt="Salgótarjáni luxus lakás"
          className="absolute w-full h-full object-cover transition-opacity duration-2000 opacity-0"
        />
        <img
          key={imageIndex}
          src={images[imageIndex]}
          alt="Salgótarjáni luxus lakás"
          className="absolute w-full h-full object-cover transition-opacity duration-2000 opacity-100"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <div className="relative h-full flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl w-full text-center text-white animate-fadeIn">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance drop-shadow-lg">
            Luxus lakás <span className="text-accent">Salgótarjánban</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 drop-shadow-md">
            Kényelmes, modern apartman a város szívében
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 animate-slideUp">
            <button
              onClick={onBook}
              className="px-8 py-4 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Foglalás - 8000 Ft/éjszaka
            </button>

            <a
              href={`tel:${PHONE_NUMBER}`}
              className="px-8 py-4 bg-white/20 backdrop-blur-md text-white rounded-lg font-semibold hover:bg-white/30 border border-white/30 transition-all duration-300 transform hover:scale-105 flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              Hívás
            </a>
          </div>

          <div className="grid grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="bg-black/30 backdrop-blur-sm p-4 rounded-lg">
              <div className="text-3xl font-bold text-accent">50</div>
              <p className="text-sm text-white/80">m² terület</p>
            </div>
            <div className="bg-black/30 backdrop-blur-sm p-4 rounded-lg">
              <div className="text-3xl font-bold text-accent">2</div>
              <p className="text-sm text-white/80">Szobák</p>
            </div>
            <div className="bg-black/30 backdrop-blur-sm p-4 rounded-lg">
              <div className="text-3xl font-bold text-accent">4.9/5</div>
              <p className="text-sm text-white/80">Értékelés</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
