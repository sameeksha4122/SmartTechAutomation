import React from 'react';
import { ArrowRight, MapPin, Phone, ShieldCheck, Star } from 'lucide-react';
import heroLiving from '../assets/hero-living.jpg';
import { BUSINESS_INFO } from '../data/smartechData';

export default function Hero({ activeScene, lighting, temperature, security }) {
  const brightnessFilter = 0.72 + (lighting / 100) * 0.34;

  return (
    <section id="top" className="hero">
      <div className="container hero__grid">
        <div>
          <div className="hero__badge">
            <span className="hero__stars">
              <Star size={14} fill="currentColor" />
              <span>{BUSINESS_INFO.rating}</span>
            </span>
            <span>{BUSINESS_INFO.reviewCount} Google reviews</span>
            <span aria-hidden="true">·</span>
            <span>Sonegaon, Nagpur</span>
          </div>

          <h1 className="hero__title">
            Integrated Security &amp; <span>Intuitive</span> Smart Home Control.
          </h1>

          <p className="hero__desc">
            {BUSINESS_INFO.description} Engineered for modern residences, villas, and apartments
            across Nagpur — with showroom demonstrations on Wardha Road.
          </p>

          <div className="hero__ctas">
            <a href="#contact" className="btn btn--primary">
              <span>Book a Free Site Visit</span>
              <ArrowRight size={17} />
            </a>
            <a href={BUSINESS_INFO.phoneHref} className="btn btn--secondary">
              <Phone size={16} />
              <span>Call {BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a
              href={BUSINESS_INFO.directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="btn btn--secondary"
            >
              <MapPin size={16} />
              <span>Directions</span>
            </a>
          </div>

          <div className="hero__metrics">
            <div>
              <div className="metric__val">{BUSINESS_INFO.rating} ★</div>
              <div className="metric__label">{BUSINESS_INFO.reviewCount} Google reviews</div>
            </div>
            <div>
              <div className="metric__val">Retrofit &amp; New</div>
              <div className="metric__label">Zero-clutter wiring options</div>
            </div>
            <div>
              <div className="metric__val">Open till 8 PM</div>
              <div className="metric__label">101, Wardha Rd, Nagpur</div>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__frame">
            <img
              src={heroLiving}
              alt="Modern Nagpur smart living room with architectural cove lighting and glass touch control panel"
              style={{ filter: `brightness(${brightnessFilter.toFixed(2)})` }}
            />
            <div className="hero__frame-overlay" />

            <div className="hero__telemetry">
              <div>
                <div className="hero__telemetry-title">
                  <ShieldCheck size={17} color="#e2a256" />
                  <span>Active Scene: {activeScene}</span>
                </div>
                <div className="hero__telemetry-sub">
                  Lighting {lighting}% · Climate {temperature}°C · Perimeter {security}
                </div>
              </div>
              <a href="#control-lab" className="hero__telemetry-pill">
                Try Controls ↓
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
