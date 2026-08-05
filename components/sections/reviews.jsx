"use client";

import { useState } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      name: "János M.",
      rating: 5,
      date: "2024 november",
      text: "Fantasztikus lakás! Nagyon tiszta, kényelmes és gyorsan reagáltak az összes kérdésemre. Biztosan visszatérek!",
      avatar: "/man-avatar.png",
    },
    {
      name: "Erzsébet K.",
      rating: 5,
      date: "2024 november",
      text: "Az apartman még szebb, mint a képeken. A közeli látnivalók remek, és az ár-érték arány kiváló. Ajánlom!",
      avatar: "/diverse-woman-avatar.png",
    },
    {
      name: "Péter L.",
      rating: 4,
      date: "2024 október",
      text: "Nagyon szép, modern hely. A helyiek nagyon kedvesek voltak. Egy kis zaj az utcáról, de nem nagy probléma.",
      avatar: "/man-avatar.png",
    },
    {
      name: "Márta S.",
      rating: 5,
      date: "2024 szeptember",
      text: "Szuper atmosféra, tökéletes hobbélyek és barátságos szomszédok. Nem értem, miért nem foglalok másnap!",
      avatar: "/diverse-woman-avatar.png",
    },
    {
      name: "Tamás B.",
      rating: 5,
      date: "2024 szeptember",
      text: "Minden tökéletes volt. Az apartman, a helyszín, a környezet. 10/10 és ajánlom mindenkinek!",
      avatar: "/man-avatar.png",
    },
  ];

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const getReviewClass = (index) => {
    if (index === currentIndex) {
      return "scale-100 opacity-100 z-10";
    }
    return "scale-90 opacity-40";
  };

  return (
    <section
      id="reviews"
      className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden section-slant section-slant-next"
      style={{
        backgroundImage:
          'url("/salgotarjan-city-apartment-building-scenic-view.jpg")',
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/80 to-background/90 backdrop-blur-md"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <h2 className="text-4xl font-bold mb-12 text-center text-balance">
          Vendégek véleménye
        </h2>

        <div className="relative">
          <div className="flex items-center justify-center gap-4">
            {/* Previous button */}
            <button
              onClick={goToPrevious}
              className="p-2 rounded-full border border-border hover:bg-secondary transition-colors flex-shrink-0 z-20"
              aria-label="Előző vélemény"
            >
              <ChevronLeft size={24} />
            </button>

            {/* Reviews carousel */}
            <div className="flex-1 overflow-hidden">
              <div className="flex justify-center items-center min-h-80">
                {reviews.map((review, index) => {
                  const isVisible = Math.abs(index - currentIndex) <= 1;

                  return (
                    isVisible && (
                      <div
                        key={index}
                        className={`absolute transition-all duration-500 ease-out w-full max-w-lg px-4 ${getReviewClass(
                          index
                        )}`}
                      >
                        <div className="bg-background p-8 rounded-lg border border-border">
                          <div className="flex items-center gap-4 mb-4">
                            <img
                              src={review.avatar || "/placeholder.svg"}
                              alt={review.name}
                              className="w-14 h-14 rounded-full bg-muted"
                            />
                            <div>
                              <h3 className="font-semibold text-lg">
                                {review.name}
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                {review.date}
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-1 mb-4">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star
                                key={i}
                                size={18}
                                className="fill-accent text-accent"
                              />
                            ))}
                          </div>
                          <p className="text-muted-foreground leading-relaxed text-lg">
                            {review.text}
                          </p>
                        </div>
                      </div>
                    )
                  );
                })}
              </div>
            </div>

            {/* Next button */}
            <button
              onClick={goToNext}
              className="p-2 rounded-full border border-border hover:bg-secondary transition-colors flex-shrink-0 z-20"
              aria-label="Következő vélemény"
            >
              <ChevronRight size={24} />
            </button>
          </div>

          <div className="flex justify-center gap-2 mt-8">
            {reviews.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex ? "bg-accent w-8" : "bg-border"
                }`}
                aria-label={`${index + 1}. vélemény`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
