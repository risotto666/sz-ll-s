import { Wifi, UtensilsCrossed, Tv, Sofa, Droplet, Wind } from "lucide-react";

export default function Amenities() {
  const amenities = [
    {
      icon: Wifi,
      name: "WiFi",
      description: "Ingyenes, gyors internet kapcsolat",
    },
    {
      icon: UtensilsCrossed,
      name: "Teljes konyha",
      description: "Összes szükséges felszerelés",
    },
    {
      icon: Tv,
      name: "TV & Streaming",
      description: "Okos TV összes platformmal",
    },
    {
      icon: Sofa,
      name: "Komfortos bútor",
      description: "Premium minőségű felszerelés",
    },
    {
      icon: Droplet,
      name: "Meleg víz",
      description: "Biztosan elérhető minden időben",
    },
    { icon: Wind, name: "Klíma", description: "Állítható hőmérséklet" },
  ];

  return (
    <section
      id="amenities"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-background section-slant section-slant-next"
    >
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-balance">Felszereltség</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {amenities.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="p-6 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors"
              >
                <Icon className="w-12 h-12 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-2">{item.name}</h3>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
