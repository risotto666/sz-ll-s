"use client";

import { useEffect, useState } from "react";
import { MapPin } from "lucide-react";

export default function Location() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section
      id="location"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-background section-slant section-slant-next"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 flex items-center gap-3 text-balance">
          <MapPin className="text-accent" />
          Helyszín
        </h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold mb-6">Salgótarján</h3>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Az apartman Salgótarján szívében található, amely egy csodálatos
              város a Nógrád megyében. A város gazdag szellemi és kulturális
              örökséggel rendelkezik, és számos látnivaló vonz ide turistákat.
            </p>
            <div className="bg-accent/10 p-6 rounded-lg mb-6">
              <p className="font-semibold mb-2">📍 Cím</p>
              <p className="text-muted-foreground">Salgótarján, Magyarország</p>
            </div>
            <div className="bg-accent/10 p-6 rounded-lg">
              <p className="font-semibold mb-2">🚗 Közlekedés</p>
              <p className="text-muted-foreground">
                Könnyen elérhető autóval és tömegközlekedéssel egyaránt.
                Budapest-től körülbelül 110 km távolságban.
              </p>
            </div>
          </div>
          <div className="bg-muted rounded-lg overflow-hidden h-96 border border-border">
            {isMounted && (
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2693.2324324324324!2d19.6027777!3d48.1708333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4741c1c1c1c1c1c1%3A0x1c1c1c1c1c1c1c1c!2sSalgótarján%2C%20Hungary!5e0!3m2!1sen!2shu!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
