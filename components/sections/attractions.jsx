import { MapPin, Clock } from "lucide-react";
import Image from "next/image";

export default function Attractions() {
  const attractions = [
    {
      name: "Salgó Vára",
      description: "Eredeti és lenyűgöző vár a város felett",
      distance: "3.2 km",
      time: "45 perc gyalog",
      image: "salgovar.jpg",
    },
    {
      name: "Hollókő",
      description: "Magyarországon egyedülálló Világörökségi falu",
      distance: "8.5 km",
      time: "15 perc autóval",
      image: "holloko.png",
    },
    {
      name: "Szentkút",
      description: "Római katolikus nemzeti kegyhely",
      distance: "1.1 km",
      time: "15 perc gyalog",
      image: "szentkut.jpg",
    },
    {
      name: "Somoskő vára",
      description: "Büszke vár a trianoni határon",
      distance: "2.8 km",
      time: "8 perc autóval",
      image: "somosko.jpg",
    },
    {
      name: "Gyadai tanösvény",
      description: "Csodálatos természeti terület túrázáshoz",
      distance: "2.1 km",
      time: "5 perc autóval",
      image: "gyada.jpg",
    },
    {
      name: "Buddha park",
      description: "Buddhista templom",
      distance: "0.8 km",
      time: "10 perc gyalog",
      image: "buddha.jpeg",
    },
  ];

  return (
    <section
      id="attractions"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/20 section-slant section-slant-next"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-balance">
          Közeli látnivalók
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {attractions.map((attraction, index) => (
            <div
              key={index}
              className="bg-background p-6 rounded-lg border border-border hover:border-accent transition-colors"
            >
              <div className="flex items-start gap-3 mb-3">
                <MapPin className="w-5 h-5 text-accent flex-shrink-0 mt-1" />
                <h3 className="text-lg font-semibold">{attraction.name}</h3>
              </div>
              <p className="text-muted-foreground mb-4">
                {attraction.description}
              </p>
              <div className="flex items-center gap-4 text-sm">
                <span className="flex items-center gap-1 text-accent font-semibold">
                  <MapPin size={16} />
                  {attraction.distance}
                </span>
                <span className="flex items-center gap-1 text-muted-foreground">
                  <Clock size={16} />
                  {attraction.time}
                </span>
              </div>
              <Image
                src={attraction.image || "/placeholder.svg"}
                alt={attraction.name}
                width={500}
                height={500}
                className="w-full h-36 object-cover mt-2 rounded-lg"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
