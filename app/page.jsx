"use client";

import { useState } from "react";
import Navigation from "@/components/navigation";
import Hero from "@/components/sections/hero";
import Gallery from "@/components/sections/gallery";
import Description from "@/components/sections/description";
import Amenities from "@/components/sections/amenities";
import Reviews from "@/components/sections/reviews";
import Location from "@/components/sections/location";
import Attractions from "@/components/sections/attractions";
import Footer from "@/components/sections/footer";
import BookingModal from "@/components/booking-modal";
import FloatingBookingButton from "@/components/floating-booking-button";

export default function Home() {
  const [showBooking, setShowBooking] = useState(false);

  return (
    <main className="bg-background text-foreground">
      <Navigation />
      <Hero onBook={() => setShowBooking(true)} />
      <Gallery />
      <Description onBook={() => setShowBooking(true)} />
      <Amenities />
      <Reviews />
      <Location />
      <Attractions />
      <Footer />
      <FloatingBookingButton onBook={() => setShowBooking(true)} />
      <BookingModal
        isOpen={showBooking}
        onClose={() => setShowBooking(false)}
      />
    </main>
  );
}
