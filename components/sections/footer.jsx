"use client";
import { Facebook, Instagram, Music, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Music, href: "https://tiktok.com", label: "TikTok" },
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="footer"
      className="bg-secondary/50 border-t border-border py-12 section-slant-next"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-xl font-bold text-accent mb-4">
              Salgótarjáni Lakás
            </h3>
            <p className="text-muted-foreground mb-4">
              Egy gyönyörű, modern apartman Salgótarján szívében. Tökéletes
              választás az üzleti utazók és turisztusok számára.
            </p>
            <div className="text-sm text-muted-foreground">
              8,000 Ft / éjszaka
            </div>
          </div>

          {/* Contact Section */}
          <div>
            <h3 className="text-lg font-bold mb-4">Elérhetőség</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-muted-foreground hover:text-accent transition-colors">
                <Phone size={18} />
                <a href="tel:+36301234567">+36 30 123 4567</a>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground hover:text-accent transition-colors">
                <Mail size={18} />
                <a href="mailto:info@lakasok.hu">info@lakasok.hu</a>
              </div>
              <div className="flex items-center space-x-3 text-muted-foreground">
                <MapPin size={18} />
                <span>Salgótarján, Magyarország</span>
              </div>
            </div>
          </div>

          {/* Social Media Section */}
          <div>
            <h3 className="text-lg font-bold mb-4">Kövess bennünket</h3>
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-background rounded-lg hover:bg-accent hover:text-background transition-colors"
                    aria-label={social.label}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Salgótarjáni Lakás. Minden jog fenntartva.
            </p>
            <div className="flex space-x-6 text-sm">
              <a
                href="#"
                className="text-muted-foreground hover:text-accent transition-colors"
              >
                Adatvédelmi szabályzat
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-accent transition-colors"
              >
                Felhasználási feltételek
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
