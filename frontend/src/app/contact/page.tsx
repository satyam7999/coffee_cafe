"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactSection from "@/components/ContactSection";
import { Check } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    guests: "2",
    date: "",
    time: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: "", email: "", phone: "", guests: "2", date: "", time: "", message: "" });
    }, 4000);
  };

  return (
    <main className="min-h-screen bg-espresso text-cream">
      <Navbar />

      <section className="pt-36 pb-16 px-6 md:px-12 bg-gradient-to-b from-espresso-dark via-espresso to-coffee-dark border-b border-caramel/20 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs font-mono tracking-[0.4em] uppercase text-caramel-light mb-4 block">
            // Table Reservations & Inquiries
          </span>
          <h1 className="font-serif text-5xl sm:text-7xl font-bold tracking-tight mb-4">
            GET IN TOUCH
          </h1>
          <p className="text-base sm:text-lg text-beigeSoft/80 max-w-xl mx-auto font-light leading-relaxed">
            Reserve a quiet corner for morning conversations or get in touch regarding private roasting masterclasses.
          </p>
        </div>
      </section>

      {/* Reservation Form */}
      <section className="py-20 px-6 md:px-12 max-w-4xl mx-auto">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border-caramel/30">
          <h2 className="font-serif text-3xl font-bold text-cream mb-6 text-center">
            RESERVE A TABLE
          </h2>

          {submitted ? (
            <div className="py-16 text-center text-caramel-light flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-caramel/30 border border-caramel-light flex items-center justify-center mb-4">
                <Check className="h-8 w-8 text-caramel-light" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-cream mb-2">Reservation Request Received!</h3>
              <p className="text-xs font-mono text-beigeSoft/70">Our barista team will confirm your table shortly via SMS / Email.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="text-xs font-mono uppercase tracking-widest text-beigeSoft block mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="E.g. Vikram Malhotra"
                    className="w-full px-5 py-3.5 rounded-xl bg-coffee-medium/40 border border-caramel/30 text-cream text-xs font-mono placeholder:text-beigeSoft/30 focus:outline-none focus:border-caramel-light"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono uppercase tracking-widest text-beigeSoft block mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@example.com"
                    className="w-full px-5 py-3.5 rounded-xl bg-coffee-medium/40 border border-caramel/30 text-cream text-xs font-mono placeholder:text-beigeSoft/30 focus:outline-none focus:border-caramel-light"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div>
                  <label className="text-xs font-mono uppercase tracking-widest text-beigeSoft block mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98765 43210"
                    className="w-full px-5 py-3.5 rounded-xl bg-coffee-medium/40 border border-caramel/30 text-cream text-xs font-mono placeholder:text-beigeSoft/30 focus:outline-none focus:border-caramel-light"
                  />
                </div>

                <div>
                  <label className="text-xs font-mono uppercase tracking-widest text-beigeSoft block mb-2">
                    Guests Count
                  </label>
                  <select
                    value={form.guests}
                    onChange={(e) => setForm({ ...form, guests: e.target.value })}
                    className="w-full px-5 py-3.5 rounded-xl bg-coffee-medium/40 border border-caramel/30 text-cream text-xs font-mono focus:outline-none focus:border-caramel-light"
                  >
                    <option value="1" className="bg-espresso text-cream">1 Person</option>
                    <option value="2" className="bg-espresso text-cream">2 People</option>
                    <option value="4" className="bg-espresso text-cream">4 People</option>
                    <option value="6" className="bg-espresso text-cream">6+ Group</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-mono uppercase tracking-widest text-beigeSoft block mb-2">
                    Preferred Time
                  </label>
                  <input
                    type="time"
                    required
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full px-5 py-3.5 rounded-xl bg-coffee-medium/40 border border-caramel/30 text-cream text-xs font-mono focus:outline-none focus:border-caramel-light"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-mono uppercase tracking-widest text-beigeSoft block mb-2">
                  Special Notes or Dietary Requests
                </label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="E.g. Outdoor terrace table, oat milk preference..."
                  className="w-full px-5 py-3.5 rounded-xl bg-coffee-medium/40 border border-caramel/30 text-cream text-xs font-mono placeholder:text-beigeSoft/30 focus:outline-none focus:border-caramel-light"
                />
              </div>

              <MagneticButton
                type="submit"
                cursorType="button"
                className="w-full py-4 rounded-xl bg-gradient-to-r from-caramel via-caramel-light to-amberWarm hover:brightness-110 text-cream font-bold text-xs tracking-widest uppercase shadow-lg text-center"
              >
                CONFIRM RESERVATION REQUEST
              </MagneticButton>
            </form>
          )}
        </div>
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}
