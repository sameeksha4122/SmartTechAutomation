import React from 'react';
import { Lightbulb, ShieldCheck, Wind, Wifi, CheckCircle2 } from 'lucide-react';
import { SOLUTION_PILLARS } from '../data/smartechData';

const ICONS = {
  lighting: Lightbulb,
  security: ShieldCheck,
  climate: Wind,
  infra: Wifi,
};

export default function SolutionsGrid() {
  return (
    <section id="solutions" className="section">
      <div className="container">
        <div className="section__head">
          <div>
            <span className="eyebrow">Core Capabilities</span>
            <h2 className="section__title">Complete Automation &amp; Security Under One Roof</h2>
          </div>
          <p className="section__subtitle">
            Designed, supplied, and commissioned by our Nagpur engineering team for new
            constructions and occupied homes alike.
          </p>
        </div>

        <div className="solutions-grid">
          {SOLUTION_PILLARS.map((pillar) => {
            const Icon = ICONS[pillar.id] || Lightbulb;
            return (
              <article key={pillar.id} className="solution-card">
                <div className="solution-card__icon">
                  <Icon size={24} />
                </div>
                <div>
                  <h3 className="solution-card__title">{pillar.title}</h3>
                  <p className="solution-card__desc" style={{ marginTop: 10 }}>
                    {pillar.desc}
                  </p>
                </div>
                <ul className="solution-card__list">
                  {pillar.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
