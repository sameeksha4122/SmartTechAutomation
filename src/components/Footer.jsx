import React from 'react';
import { Cpu } from 'lucide-react';
import { BUSINESS_INFO } from '../data/smartechData';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#ffffff' }}>
              <Cpu size={20} color="#e2a256" />
              <strong style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.04em' }}>
                {BUSINESS_INFO.name}
              </strong>
            </div>
            <p style={{ marginTop: 10, maxWidth: 420, fontSize: '0.88rem' }}>
              {BUSINESS_INFO.description}
            </p>
            <p style={{ marginTop: 8, fontSize: '0.82rem' }}>{BUSINESS_INFO.address}</p>
          </div>

          <div className="footer__links">
            <a href="#control-lab">Live Control</a>
            <a href="#solutions">Solutions</a>
            <a href="#security">Security</a>
            <a href="#reviews">Reviews</a>
            <a href="#contact">Contact</a>
            <a href={BUSINESS_INFO.directionsUrl} target="_blank" rel="noreferrer">
              Directions
            </a>
            <a href={BUSINESS_INFO.streetViewUrl} target="_blank" rel="noreferrer">
              See Outside
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {new Date().getFullYear()} {BUSINESS_INFO.name} · Nagpur, Maharashtra
          </span>
          <span>
            Phone: <a href={BUSINESS_INFO.phoneHref}>{BUSINESS_INFO.phoneDisplay}</a> ·{' '}
            {BUSINESS_INFO.hoursSummary}
          </span>
        </div>
      </div>
    </footer>
  );
}
