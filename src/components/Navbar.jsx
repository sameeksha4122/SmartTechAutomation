import React, { useState } from "react";
import { Cpu, Menu, Phone, X, MapPin, Clock, ExternalLink } from "lucide-react";
import { BUSINESS_INFO } from "../data/smartechData";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Live Control", href: "#control-lab" },
    { label: "Solutions", href: "#solutions" },
    { label: "Security", href: "#security" },
    { label: "Reviews", href: "#reviews" },
    { label: "Visit Us", href: "#contact" },
  ];

  console.log(navItems, "navItems");
  return (
    <>
      <div className="top-strip">
        <div className="container top-strip__inner">
          <div className="top-strip__group">
            <span className="top-strip__item">
              <MapPin size={14} />
              <span>101, Wardha Rd, Sonegaon, Nagpur</span>
            </span>
            <span className="top-strip__item">
              <span className="status-dot" aria-hidden="true" />
              <strong>{BUSINESS_INFO.hoursSummary}</strong>
              <span>({BUSINESS_INFO.hoursDetail})</span>
            </span>
          </div>
          <div className="top-strip__group">
            <a
              href={BUSINESS_INFO.streetViewUrl}
              target="_blank"
              rel="noreferrer"
              className="top-strip__item"
            >
              <span>See outside (Street View)</span>
              <ExternalLink size={12} />
            </a>
            <a href={BUSINESS_INFO.phoneHref} className="top-strip__item">
              <Phone size={13} />
              <strong>{BUSINESS_INFO.phoneDisplay}</strong>
            </a>
          </div>
        </div>
      </div>

      <header className="navbar">
        <div className="container navbar__inner">
          <a
            href="#top"
            className="brand"
            aria-label="SMARTECH AUTOMATION Home"
          >
            <div className="brand__mark">
              <Cpu size={20} strokeWidth={2} />
            </div>
            <div className="brand__text">
              <span className="brand__name">{BUSINESS_INFO.name}</span>
              <span className="brand__sub">Nagpur · Smart Living</span>
            </div>
          </a>

          <nav className="nav-links" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <a href={BUSINESS_INFO.phoneHref} className="btn btn--secondary">
              <Phone size={16} />
              <span>{BUSINESS_INFO.phoneDisplay}</span>
            </a>
            <a href="#contact" className="btn btn--primary">
              Book Demo
            </a>
          </div>

          <button
            type="button"
            className="navbar__menu-btn"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className={`mobile-drawer ${menuOpen ? "is-open" : ""}`}>
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-link"
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={BUSINESS_INFO.phoneHref}
            className="btn btn--secondary"
            onClick={() => setMenuOpen(false)}
          >
            <Phone size={16} />
            <span>Call {BUSINESS_INFO.phoneDisplay}</span>
          </a>
          <a
            href="#contact"
            className="btn btn--primary"
            onClick={() => setMenuOpen(false)}
          >
            Book Home Consultation
          </a>
        </div>
      </header>
    </>
  );
}
