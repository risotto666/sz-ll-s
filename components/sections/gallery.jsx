"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Gallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    { url: "/modern-apartment-living-room.png", alt: "Nappali" },
    { url: "/modern-bedroom-with-comfortable-bed.jpg", alt: "Hálószoba" },
    { url: "/modern-kitchen-appliances.png", alt: "Konyha" },
    { url: "/modern-bathroom-with-shower.png", alt: "Fürdőszoba" },
    { url: "/balcony.jpg", alt: "Erkély" },
  ];

  const previous = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const next = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="gallery"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-background section-slant section-slant-next"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-balance">Galléria</h2>
        <div className="space-y-6">
          <div className="relative h-96 bg-muted rounded-xl overflow-hidden">
            <img
              src={images[currentIndex].url || "/placeholder.svg"}
              alt={images[currentIndex].alt}
              className="w-full h-full object-cover"
            />
            <button
              onClick={previous}
              className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-background/80 hover:bg-background rounded-full transition-colors z-10"
              aria-label="Előző kép"
            >
              <ChevronLeft size={24} />
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-background/80 hover:bg-background rounded-full transition-colors z-10"
              aria-label="Következő kép"
            >
              <ChevronRight size={24} />
            </button>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-20 rounded-lg overflow-hidden border-2 transition-all ${
                  index === currentIndex ? "border-accent" : "border-border"
                }`}
              >
                <img
                  src={image.url || "/placeholder.svg"}
                  alt={image.alt}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
