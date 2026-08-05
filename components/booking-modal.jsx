"use client";

import { useState } from "react";
import { X } from "lucide-react";

export default function BookingModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    checkIn: "",
    checkOut: "",
    guests: 1,
    name: "",
    email: "",
    phone: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Foglalás adatok:", formData);
    alert(
      "Köszönjük a foglalásodért! Hamarosan felvesszük veled a kapcsolatot."
    );
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-background rounded-2xl shadow-2xl w-full max-w-lg md:max-w-2xl max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible border border-border">
        <div className="sticky top-0 flex justify-between items-center p-6 border-b border-border bg-background">
          <h2 className="text-2xl font-bold">Foglalás</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-secondary rounded-lg transition-colors"
            aria-label="Bezárás"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">
                Érkezés dátuma
              </label>
              <input
                type="date"
                name="checkIn"
                value={formData.checkIn}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border rounded-lg bg-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">
                Távozás dátuma
              </label>
              <input
                type="date"
                name="checkOut"
                value={formData.checkOut}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-border rounded-lg bg-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Vendégek száma
            </label>
            <select
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-border rounded-lg bg-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent"
            >
              {[1, 2].map((num) => (
                <option key={num} value={num}>
                  {num} {num === 1 ? "vendég" : "vendég"}
                </option>
              ))}
            </select>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">Név</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Teljes név"
                className="w-full px-4 py-2 border border-border rounded-lg bg-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="example@email.com"
                className="w-full px-4 py-2 border border-border rounded-lg bg-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Telefonszám
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
              placeholder="+36 (30) 123-4567"
              className="w-full px-4 py-2 border border-border rounded-lg bg-secondary/50 focus:outline-none focus:ring-2 focus:ring-accent"
            />
          </div>

          <div className="bg-accent/10 p-4 rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">
              Becsült összár:
            </p>
            <p className="text-2xl font-bold text-accent">
              {formData.checkIn && formData.checkOut
                ? (() => {
                    const nights = Math.ceil(
                      (new Date(formData.checkOut) -
                        new Date(formData.checkIn)) /
                        (1000 * 60 * 60 * 24)
                    );
                    return nights > 0 ? `${nights * 8000} Ft` : "0 Ft";
                  })()
                : "0 Ft"}
            </p>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border border-border rounded-lg font-semibold hover:bg-secondary transition-colors"
            >
              Mégsem
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:opacity-90 transition-all"
            >
              Foglalás megerősítése
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
