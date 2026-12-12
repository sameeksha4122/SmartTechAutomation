import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Navigation,
  Eye,
  Globe,
  CheckCircle2,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/smartechData';

const INTEREST_OPTIONS = [
  'Lighting & Touch Panels',
  'CCTV & Surveillance',
  'Smart Door Locks',
  'Motorized Curtains',
  'Video Intercom / PBX',
  'Solar & Energy',
];

export default function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [propertyType, setPropertyType] = useState('New Home / Villa');
  const [locationArea, setLocationArea] = useState('');
  const [selectedInterests, setSelectedInterests] = useState([
    'Lighting & Touch Panels',
    'CCTV & Surveillance',
  ]);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const toggleInterest = (item) => {
    setSelectedInterests((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section__head">
          <div>
            <span className="eyebrow">Schedule a Visit or Site Survey</span>
            <h2 className="section__title">Visit Our Wardha Road Experience Center</h2>
          </div>
          <p className="section__subtitle">
            Drop by our Sonegaon office before 8:00 PM or request a free on-site automation
            assessment anywhere in Nagpur.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-card">
            <h3 style={{ fontSize: '1.35rem' }}>Request a Callback or Demo</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', marginTop: 6 }}>
              Share your property stage and requirements — our Nagpur specialist will call you back
              during business hours.
            </p>

            {submitted ? (
              <div className="form-success" role="status">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700 }}>
                  <CheckCircle2 size={20} />
                  <span>Consultation Request Prepared for {name}</span>
                </div>
                <p style={{ marginTop: 8, fontSize: '0.9rem' }}>
                  For immediate scheduling, tap below to call{' '}
                  <strong>{BUSINESS_INFO.phoneDisplay}</strong> directly or visit us at 101, Wardha
                  Rd, Sonegaon.
                </p>
                <div style={{ display: 'flex', gap: 10, marginTop: 14, flexWrap: 'wrap' }}>
                  <a href={BUSINESS_INFO.phoneHref} className="btn btn--primary">
                    <Phone size={15} />
                    <span>Call {BUSINESS_INFO.phoneDisplay}</span>
                  </a>
                  <button
                    type="button"
                    className="btn btn--secondary"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setPhone('');
                      setNotes('');
                    }}
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form className="form-grid" onSubmit={handleSubmit}>
                <div className="form-row-2">
                  <div className="field">
                    <label htmlFor="lead-name">Full Name *</label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      placeholder="e.g., Rohan Joshi"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="lead-phone">Phone / WhatsApp *</label>
                    <input
                      id="lead-phone"
                      type="tel"
                      required
                      placeholder="e.g., 091090 00635"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="field">
                    <label htmlFor="lead-property">Project Stage</label>
                    <select
                      id="lead-property"
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                    >
                      <option>New Home / Villa</option>
                      <option>Under-Construction Apartment</option>
                      <option>Existing Home Retrofit</option>
                      <option>Commercial / Office Security</option>
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="lead-area">Nagpur Locality</label>
                    <input
                      id="lead-area"
                      type="text"
                      placeholder="e.g., Sonegaon, Civil Lines"
                      value={locationArea}
                      onChange={(e) => setLocationArea(e.target.value)}
                    />
                  </div>
                </div>

                <div className="field">
                  <label>Interested Solutions</label>
                  <div className="interest-chips">
                    {INTEREST_OPTIONS.map((item) => {
                      const selected = selectedInterests.includes(item);
                      return (
                        <button
                          key={item}
                          type="button"
                          className={`interest-chip ${selected ? 'is-selected' : ''}`}
                          onClick={() => toggleInterest(item)}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="lead-notes">Project Details (Optional)</label>
                  <textarea
                    id="lead-notes"
                    rows={3}
                    placeholder="Number of rooms, switches, cameras, or preferred visit time..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <button type="submit" className="btn btn--brass" style={{ width: '100%' }}>
                  <Send size={16} />
                  <span>Book Consultation</span>
                </button>
              </form>
            )}
          </div>

          <div className="location-card">
            <h3 style={{ fontSize: '1.35rem' }}>{BUSINESS_INFO.name}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.925rem', marginTop: 6 }}>
              {BUSINESS_INFO.category} · {BUSINESS_INFO.rating} ★ ({BUSINESS_INFO.reviewCount}{' '}
              reviews)
            </p>

            <div className="location-list">
              <div className="location-item">
                <div className="location-item__icon">
                  <MapPin size={18} />
                </div>
                <div>
                  <div className="location-item__label">Address</div>
                  <div className="location-item__val">{BUSINESS_INFO.address}</div>
                </div>
              </div>

              <div className="location-item">
                <div className="location-item__icon">
                  <Phone size={18} />
                </div>
                <div>
                  <div className="location-item__label">Phone</div>
                  <a href={BUSINESS_INFO.phoneHref} className="location-item__val">
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="location-item">
                <div className="location-item__icon">
                  <Clock size={18} />
                </div>
                <div>
                  <div className="location-item__label">Hours</div>
                  <div className="location-item__val">
                    {BUSINESS_INFO.hoursSummary} · {BUSINESS_INFO.hoursDetail}
                  </div>
                </div>
              </div>
            </div>

            <div className="location-actions">
              <a
                href={BUSINESS_INFO.directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--primary"
              >
                <Navigation size={15} />
                <span>Directions</span>
              </a>
              <a
                href={BUSINESS_INFO.streetViewUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary"
              >
                <Eye size={15} />
                <span>See Outside</span>
              </a>
              <a
                href={BUSINESS_INFO.existingSiteUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary"
              >
                <Globe size={15} />
                <span>Google Site</span>
              </a>
            </div>

            <div className="map-embed-card">
              <iframe
                title="SMARTECH AUTOMATION 101 Wardha Rd Sonegaon Nagpur Map"
                src={BUSINESS_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
