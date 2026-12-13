"use client";

import { useState } from "react";

const services = [
  { name: "Haircut & Styling", price: 35, desc: "A beautiful style made just for you." },
  { name: "Hair Colour", price: 65, desc: "Refresh your look with a new colour." },
  { name: "Facial Treatment", price: 40, desc: "A relaxing glow-boosting treatment." },
  { name: "Bridal Makeup", price: 120, desc: "Look unforgettable on your special day." },
  { name: "Party Makeup", price: 75, desc: "Glamour for every celebration." },
  { name: "Hair Spa", price: 45, desc: "Nourishment and care for your hair." }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main>
      <div className="announcement">
        A LITTLE LUXURY, JUST FOR YOU
      </div>

      <header className="header">
        <a className="logo" href="#">LUMIÈRE <span>BEAUTY STUDIO</span></a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a className="nav-book" href="#booking" onClick={() => setMenuOpen(false)}>Book Now</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO LUMIÈRE</p>
          <h1>Beauty is an<br /><em>art of feeling.</em></h1>
          <p className="hero-desc">Discover a moment of luxury, care and confidence.</p>
          <a className="gold-button" href="#booking">BOOK YOUR VISIT</a>
        </div>
        <div className="hero-note">BEAUTY · ELEGANCE · YOU</div>
      </section>

      <section className="intro section">
        <p className="eyebrow">YOUR BEAUTY, OUR PASSION</p>
        <h2>Feel beautiful.<br /><em>Feel like you.</em></h2>
        <p>From everyday elegance to your most special moments, enjoy personalised beauty treatments in a calm and welcoming space.</p>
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
                <a href="#booking">BOOK ↗</a>
              </div>
            </article>
          ))}
        </div>
        <p className="demo-note">Portfolio demonstration prices — replace with the salon's actual prices.</p>
      </section>

      <section className="about section" id="about">
        <div className="about-image">
          <div className="image-caption">THE ART OF SELF-CARE</div>
        </div>
        <div className="about-text">
          <p className="eyebrow">A MOMENT FOR YOU</p>
          <h2>Where beauty<br /><em>meets serenity.</em></h2>
          <p>At Lumière Beauty Studio, every detail is designed around you. Our vision is simple: thoughtful care, beautiful experiences and confidence that shines from within.</p>
          <a className="text-link" href="#booking">EXPERIENCE LUMIÈRE ↗</a>
        </div>
      </section>

      <section className="booking section" id="booking">
        <p className="eyebrow">YOUR TIME, YOUR MOMENT</p>
        <h2>Ready for a little<br /><em>you time?</em></h2>
        <p>Request your appointment and our team will get back to you to confirm availability.</p>
        <a className="gold-button" href="#contact">REQUEST AN APPOINTMENT</a>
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
        <p className="copyright">© 2026 LUMIÈRE BEAUTY STUDIO · PORTFOLIO DEMO</p>
      </footer>
    </main>
  );
}

