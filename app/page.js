"use client";

import { useState } from "react";
import { supabase } from "../lib/supabase";

const services = [
  { name: "Haircut & Styling", price: 35, desc: "A beautiful style made just for you." },
  { name: "Hair Colour", price: 65, desc: "Refresh your look with a new colour." },
  { name: "Facial Treatment", price: 40, desc: "A relaxing glow-boosting treatment." },
  { name: "Bridal Makeup", price: 120, desc: "Look unforgettable on your special day." },
  { name: "Party Makeup", price: 75, desc: "Glamour for every celebration." },
  { name: "Hair Spa", price: 45, desc: "Nourishment and care for your hair." }
];

const timeSlots = [
  "10:00 AM", "11:00 AM", "12:00 PM",
  "01:00 PM", "02:00 PM", "03:00 PM",
  "04:00 PM", "05:00 PM"
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceName, setServiceName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const selectedService = services.find(
    (service) => service.name === serviceName
  );

  const today = new Date().toLocaleDateString("en-CA");

  async function handleBooking(event) {
    event.preventDefault();
    setMessage("");

    if (!selectedService) {
      setMessage("Please select a service.");
      return;
    }

    if (date < today) {
      setMessage("Please select a future date.");
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase
        .from("appointments")
        .insert({
          customer_name: customerName.trim(),
          phone: phone.trim(),
          service_name: selectedService.name,
          service_price: selectedService.price,
          appointment_date: date,
          appointment_time: time
        })
        .select("id")
        .single();

      if (error) {
        console.error("Supabase booking error:", error);
        setMessage("Booking error: " + error.message);
        return;
      }

      setMessage(
        "Your appointment request has been received! Booking ID: " +
        data.id +
        " | Status: Pending."
      );

      setCustomerName("");
      setPhone("");
      setServiceName("");
      setDate("");
      setTime("");

    } catch (error) {
      console.error("Unexpected booking error:", error);
      setMessage(
        "Unexpected error: " +
        (error?.message || "Please try again.")
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <div className="announcement">
        A LITTLE LUXURY, JUST FOR YOU
      </div>

      <header className="header">
        <a className="logo" href="#">
          LUMIÈRE <span>BEAUTY STUDIO</span>
        </a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a className="nav-book" href="#booking" onClick={() => setMenuOpen(false)}>
            Book Now
          </a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO LUMIÈRE</p>
          <h1>Beauty is an<br /><em>art of feeling.</em></h1>
          <p className="hero-desc">
            Discover a moment of luxury, care and confidence.
          </p>
          <a className="gold-button" href="#booking">BOOK YOUR VISIT</a>
        </div>
        <div className="hero-note">BEAUTY · ELEGANCE · YOU</div>
      </section>

      <section className="intro section">
        <p className="eyebrow">YOUR BEAUTY, OUR PASSION</p>
        <h2>Feel beautiful.<br /><em>Feel like you.</em></h2>
        <p>
          From everyday elegance to your most special moments, enjoy
          personalised beauty treatments in a calm and welcoming space.
        </p>
      </section>

      <section className="section services" id="services">
        <div className="section-heading">
          <p className="eyebrow">THE LUMIÈRE EXPERIENCE</p>
          <h2>Our Services</h2>
          <p>Thoughtful treatments, beautiful results.</p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.name}>
              <div className="service-number">✧</div>
              <h3>{service.name}</h3>
              <p>{service.desc}</p>
              <div className="service-bottom">
                <span>From £{service.price}</span>
                <a
                  href="#booking"
                  onClick={() => setServiceName(service.name)}
                >
                  BOOK ↗
                </a>
              </div>
            </article>
          ))}
        </div>

        <p className="demo-note">
          Portfolio demonstration prices — replace with the salon's actual prices.
        </p>
      </section>

      <section className="about section" id="about">
        <div className="about-image">
          <div className="image-caption">THE ART OF SELF-CARE</div>
        </div>

        <div className="about-text">
          <p className="eyebrow">A MOMENT FOR YOU</p>
          <h2>Where beauty<br /><em>meets serenity.</em></h2>
          <p>
            At Lumière Beauty Studio, every detail is designed around you.
            Our vision is simple: thoughtful care, beautiful experiences
            and confidence that shines from within.
          </p>
          <a className="text-link" href="#booking">
            EXPERIENCE LUMIÈRE ↗
          </a>
        </div>
      </section>

      <section className="booking section" id="booking">
        <p className="eyebrow">YOUR TIME, YOUR MOMENT</p>
        <h2>Request an<br /><em>appointment.</em></h2>
        <p>Choose your service and preferred appointment time.</p>

        <form className="booking-form" onSubmit={handleBooking}>
          <label>Your Name</label>
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Enter your full name"
            required
          />

          <label>Phone Number</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter your phone number"
            required
          />

          <label>Select Service</label>
          <select
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
            required
          >
            <option value="">Choose a service</option>
            {services.map((service) => (
              <option key={service.name} value={service.name}>
                {service.name} — £{service.price}
              </option>
            ))}
          </select>

          {selectedService && (
            <p>Selected service price: £{selectedService.price}</p>
          )}

          <label>Appointment Date</label>
          <input
            type="date"
            value={date}
            min={today}
            onChange={(e) => setDate(e.target.value)}
            required
          />

          <label>Preferred Time</label>
          <select
            value={time}
            onChange={(e) => setTime(e.target.value)}
            required
          >
            <option value="">Choose a time</option>
            {timeSlots.map((slot) => (
              <option key={slot} value={slot}>{slot}</option>
            ))}
          </select>

          <button
            className="gold-button"
            type="submit"
            disabled={loading}
          >
            {loading ? "SUBMITTING..." : "SUBMIT BOOKING REQUEST"}
          </button>

          {message && (
            <p role="status" style={{ marginTop: "15px", overflowWrap: "anywhere" }}>
              {message}
            </p>
          )}
        </form>
      </section>

      <footer id="contact">
        <div className="footer-logo">LUMIÈRE</div>
        <p className="footer-subtitle">BEAUTY STUDIO</p>
        <p>Beauty · Elegance · You</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#booking">Appointments</a>
        </div>

        <p className="copyright">
          © 2026 LUMIÈRE BEAUTY STUDIO · PORTFOLIO DEMO
        </p>
      </footer>
    </main>
  );
}

