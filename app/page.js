"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

const services = [
  {
    name: "Haircut & Styling",
    price: 35,
    image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Hair Colour",
    price: 65,
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Facial Treatment",
    price: 40,
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Bridal Makeup",
    price: 120,
    image: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Party Makeup",
    price: 75,
    image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=85",
  },
  {
    name: "Hair Spa",
    price: 45,
    image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=800&q=85",
  },
];

const timeSlots = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(services[0].name);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const selectedService = services.find(
    (item) => item.name === service
  );

  async function handleBooking(e) {
    e.preventDefault();

    setMessage("");
    setSuccess(false);

    if (!name.trim() || !phone.trim() || !date || !time) {
      setMessage("Please complete all fields.");
      return;
    }

    if (!selectedService) {
      setMessage("Please select a valid service.");
      return;
    }

    setLoading(true);

    try {
      const { error } = await supabase
        .from("appointments")
        .insert([
          {
            customer_name: name.trim(),
            phone: phone.trim(),
            service_name: selectedService.name,
            service_price: selectedService.price,
            appointment_date: date,
            appointment_time: time,
            status: "pending",
          },
        ]);

      if (error) throw error;

      setSuccess(true);
      setMessage(
        "Your appointment request has been submitted successfully! Status: Pending confirmation."
      );

      setName("");
      setPhone("");
      setDate("");
      setTime("");
      setService(services[0].name);
    } catch (error) {
      setSuccess(false);
      setMessage("Booking error: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="announcement">
        LUXURY BEAUTY • HAIR • MAKEUP
      </div>

      <header className="header">
        <a href="#home" className="logo">LUMIÈRE</a>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav active" : "nav"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#booking" onClick={() => setMenuOpen(false)}>Booking</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
      </header>

      <main>
        <section
          className="hero"
          id="home"
          style={{
            backgroundImage:
              "linear-gradient(rgba(25,18,14,.42), rgba(25,18,14,.42)), url('https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=2000&q=90')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="hero-content">
            <span>WELCOME TO LUMIÈRE</span>
            <h1>Beauty Begins<br />With You.</h1>
            <p>
              Discover a world of elegance, beauty and confidence.
            </p>
            <a href="#booking" className="main-button">
              BOOK AN APPOINTMENT
            </a>
          </div>
        </section>

        <section className="section" id="services">
          <div className="section-heading">
            <span>WHAT WE OFFER</span>
            <h2>Our Beauty Services</h2>
            <p>
              Discover our range of beauty and styling treatments.
            </p>
          </div>

          <div className="services-grid">
            {services.map((item) => (
              <div className="service-card" key={item.name}>
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "230px",
                    objectFit: "cover",
                    display: "block",
                    borderRadius: "8px",
                    marginBottom: "18px",
                  }}
                />
                <h3>{item.name}</h3>
                <p>Professional care and attention to detail.</p>
                <strong>£{item.price}</strong>
                <a
                  href="#booking"
                  onClick={() => setService(item.name)}
                >
                  BOOK NOW →
                </a>
              </div>
            ))}
          </div>

          <p className="demo-note">
            Demonstration prices — replace with the salon's actual prices.
          </p>
        </section>

        <section className="about-section" id="about">
          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=1100&q=90"
              alt="Elegant beauty salon interior"
              loading="lazy"
              style={{
                width: "100%",
                height: "100%",
                minHeight: "400px",
                objectFit: "cover",
                display: "block",
              }}
            />
          </div>

          <div className="about-content">
            <span>OUR PHILOSOPHY</span>
            <h2>Feel Beautiful.<br />Feel Confident.</h2>
            <p>
              At Lumière Beauty Studio, we believe beauty is personal.
              Our goal is to create a relaxing experience where every
              client feels special, confident and cared for.
            </p>
            <a href="#booking" className="main-button">
              DISCOVER YOUR EXPERIENCE
            </a>
          </div>
        </section>

        <section className="section booking-section" id="booking">
          <div className="section-heading">
            <span>YOUR BEAUTY EXPERIENCE</span>
            <h2>Request an Appointment</h2>
            <p>
              Choose your service and preferred date and time.
            </p>
          </div>

          <form className="booking-form" onSubmit={handleBooking}>
            <label>
              Your Name
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </label>

            <label>
              Phone Number
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter your phone number"
                required
              />
            </label>

            <label>
              Select Service
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
              >
                {services.map((item) => (
                  <option key={item.name} value={item.name}>
                    {item.name} — £{item.price}
                  </option>
                ))}
              </select>
            </label>

            <div className="form-row">
              <label>
                Preferred Date
                <input
                  type="date"
                  value={date}
                  min={new Date().toLocaleDateString("en-CA")}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </label>

              <label>
                Preferred Time
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  required
                >
                  <option value="">Choose time</option>
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className="booking-total">
              Estimated Price: £{selectedService.price}
            </div>

            <button
              type="submit"
              className="main-button submit-button"
              disabled={loading}
            >
              {loading ? "SUBMITTING..." : "REQUEST APPOINTMENT"}
            </button>

            {message && (
              <p
                className="booking-message"
                role="status"
                style={{
                  color: success ? "green" : "red",
                  marginTop: "15px",
                }}
              >
                {message}
              </p>
            )}

            <p className="form-note">
              Your appointment is pending until the salon confirms it.
            </p>
          </form>
        </section>

        <section className="contact-section" id="contact">
          <span>GET IN TOUCH</span>
          <h2>We'd Love to Hear From You</h2>
          <p>Contact Lumière Beauty Studio for appointment enquiries.</p>
          <a href="#booking" className="main-button">
            BOOK YOUR VISIT
          </a>
        </section>
      </main>

      <footer id="footer">
        <a href="#home" className="footer-logo">LUMIÈRE</a>
        <p>Luxury Beauty • Hair • Makeup</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#booking">Booking</a>
          <a href="#contact">Contact</a>
        </div>

        <p className="copyright">
          © {new Date().getFullYear()} Lumière Beauty Studio.
          All rights reserved.
        </p>
      </footer>
    </>
  );
                    }
