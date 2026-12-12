import React from 'react';
import { Compass, Layers, Wrench, CheckSquare } from 'lucide-react';
import smartZones from '../assets/smart-zones.jpg';
import { NAGPUR_AREAS } from '../data/smartechData';

export default function ShowroomSection() {
  return (
    <section className="section">
      <div className="container showroom-grid">
        <div>
          <span className="eyebrow">Tailored for Nagpur Homes</span>
          <h2 className="section__title">
            From Blueprint Wiring to Same-Day Retrofit Upgrades.
          </h2>
          <p className="section__subtitle" style={{ marginTop: 14 }}>
            Whether you are building a new bungalow or upgrading an occupied apartment, our team
            designs clean, reliable automation around your existing electrical layout.
          </p>

          <div className="neighborhood-tags" aria-label="Service areas in Nagpur">
            {NAGPUR_AREAS.map((area) => (
              <span key={area} className="tag-pill">
                {area}
              </span>
            ))}
          </div>

          <div className="process-list">
            <div className="process-item">
              <Compass size={20} className="process-item__icon" />
              <div>
                <div style={{ fontWeight: 600 }}>1. Showroom Demo &amp; Consultation</div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 3 }}>
                  Visit 101, Wardha Rd, Sonegaon to test touch switches, smart locks, and cameras
                  hands-on before choosing.
                </p>
              </div>
            </div>
            <div className="process-item">
              <Layers size={20} className="process-item__icon" />
              <div>
                <div style={{ fontWeight: 600 }}>2. Custom Floorplan &amp; Load Mapping</div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 3 }}>
                  We coordinate directly with your architect, interior designer, or electrician for
                  spotless execution.
                </p>
              </div>
            </div>
            <div className="process-item">
              <Wrench size={20} className="process-item__icon" />
              <div>
                <div style={{ fontWeight: 600 }}>3. Commissioning &amp; Local Support</div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 3 }}>
                  Full scene programming, family app onboarding, and prompt Nagpur-based after-sales
                  service.
                </p>
              </div>
            </div>
            <div className="process-item">
              <CheckSquare size={20} className="process-item__icon" />
              <div>
                <div style={{ fontWeight: 600 }}>Works Even Without Internet</div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 3 }}>
                  Local physical switches and scenes continue operating seamlessly if your broadband
                  drops.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="showroom-img">
          <img
            src={smartZones}
            alt="Sunlit smart home studio with automated linen curtains, ceiling speakers, and smart zone tablet"
          />
        </div>
      </div>
    </section>
  );
}
