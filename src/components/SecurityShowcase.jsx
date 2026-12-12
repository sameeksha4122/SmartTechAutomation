import React from 'react';
import { PhoneCall } from 'lucide-react';
import securityEntry from '../assets/security-entry.jpg';
import { BUSINESS_INFO, SECURITY_LAYERS } from '../data/smartechData';

export default function SecurityShowcase() {
  return (
    <section id="security" className="section section--dark">
      <div className="container split-showcase">
        <div className="showcase-img">
          <img
            src={securityEntry}
            alt="Contemporary residential entrance with smart biometric lock, video intercom, and overhead architectural CCTV camera"
          />
        </div>

        <div>
          <span className="eyebrow eyebrow--dark">Integrated Security Architecture</span>
          <h2 className="section__title" style={{ color: '#ffffff' }}>
            Every Entrance, Gate &amp; Perimeter Working Together.
          </h2>
          <p className="section__subtitle" style={{ marginTop: 14 }}>
            True home security goes beyond standalone cameras. We connect your biometric door lock,
            video intercom, CCTV network, and outdoor lights into one cohesive shield.
          </p>

          <div className="security-steps">
            {SECURITY_LAYERS.map((layer) => (
              <div key={layer.step} className="security-step">
                <span className="security-step__num">{layer.step}</span>
                <div>
                  <div className="security-step__title">{layer.title}</div>
                  <p className="security-step__desc">{layer.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 28, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <a href="#contact" className="btn btn--brass">
              Request Security Survey
            </a>
            <a href={BUSINESS_INFO.phoneHref} className="btn btn--ghost-dark">
              <PhoneCall size={16} />
              <span>Speak with Security Team</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
