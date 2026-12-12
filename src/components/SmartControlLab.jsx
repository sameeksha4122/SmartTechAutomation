import React from 'react';
import { Sun, Sunset, Moon, Briefcase, Lightbulb, Blinds, Thermometer, Shield } from 'lucide-react';
import { SMART_SCENES } from '../data/smartechData';

const SCENE_ICONS = {
  morning: Sun,
  focus: Briefcase,
  evening: Sunset,
  night: Moon,
};

export default function SmartControlLab({
  activeSceneId,
  onSelectScene,
  lighting,
  setLighting,
  curtains,
  setCurtains,
  temperature,
  setTemperature,
  security,
  setSecurity,
}) {
  const glowOpacity = (0.12 + (lighting / 100) * 0.45).toFixed(2);
  const estimatedLoadW = Math.round(lighting * 2.4 + (28 - temperature) * 18 + 45);

  return (
    <section id="control-lab" className="section section--alt">
      <div className="container">
        <div className="section__head">
          <div>
            <span className="eyebrow">Interactive Preview</span>
            <h2 className="section__title">Experience Intuitive Smart Home Control</h2>
          </div>
          <p className="section__subtitle">
            Tap a scene preset or adjust individual zones below to preview how Smartech unifies
            lighting, curtains, climate, and security in a single interface.
          </p>
        </div>

        <div className="control-lab">
          <div className="control-panel">
            <div>
              <div className="eyebrow" style={{ marginBottom: 12 }}>
                01 · One-Tap Scene Presets
              </div>
              <div className="scene-pills">
                {SMART_SCENES.map((scene) => {
                  const Icon = SCENE_ICONS[scene.id] || Sun;
                  const isActive = activeSceneId === scene.id;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      className={`scene-btn ${isActive ? 'is-active' : ''}`}
                      onClick={() => onSelectScene(scene)}
                    >
                      <Icon size={18} />
                      <div>
                        <div className="scene-btn__name">{scene.name}</div>
                        <div className="scene-btn__time">{scene.time}</div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="sliders-grid">
              <div className="control-row">
                <div className="control-row__top">
                  <span className="control-row__label">
                    <Lightbulb size={17} color="#b8732e" />
                    <span>Architectural Cove &amp; Dimmer</span>
                  </span>
                  <span className="control-row__value">{lighting}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={lighting}
                  aria-label="Lighting brightness percentage"
                  onChange={(e) => setLighting(Number(e.target.value))}
                  className="range-input"
                />
              </div>

              <div className="control-row">
                <div className="control-row__top">
                  <span className="control-row__label">
                    <Blinds size={17} color="#b8732e" />
                    <span>Motorized Sheer &amp; Drapes</span>
                  </span>
                  <span className="control-row__value">{curtains}% Open</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={curtains}
                  aria-label="Curtain openness percentage"
                  onChange={(e) => setCurtains(Number(e.target.value))}
                  className="range-input"
                />
              </div>

              <div className="control-row">
                <div className="control-row__top">
                  <span className="control-row__label">
                    <Thermometer size={17} color="#b8732e" />
                    <span>Living Room Climate Target</span>
                  </span>
                  <span className="control-row__value">{temperature}°C</span>
                </div>
                <input
                  type="range"
                  min={18}
                  max={28}
                  value={temperature}
                  aria-label="Air conditioning temperature target"
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="range-input"
                />
              </div>

              <div className="control-row">
                <div className="control-row__top">
                  <span className="control-row__label">
                    <Shield size={17} color="#b8732e" />
                    <span>Security Arming Mode</span>
                  </span>
                  <span className="control-row__value">{security}</span>
                </div>
                <div className="security-modes">
                  {['Disarmed', 'Home Stay', 'Away Armed'].map((mode) => {
                    const activeClass =
                      security === mode
                        ? mode === 'Away Armed'
                          ? 'is-active-away'
                          : 'is-active'
                        : '';
                    return (
                      <button
                        key={mode}
                        type="button"
                        className={`mode-chip ${activeClass}`}
                        onClick={() => setSecurity(mode)}
                      >
                        {mode}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="room-visualizer">
            <div>
              <div className="eyebrow eyebrow--dark" style={{ marginBottom: 10 }}>
                02 · Live Residence Telemetry
              </div>
              <h3 style={{ fontSize: '1.5rem', color: '#ffffff' }}>
                Sonegaon Residence · Living Suite
              </h3>
            </div>

            <div className="room-canvas" style={{ '--glow-opacity': glowOpacity }}>
              <div className="room-canvas__header">
                <span className="mono" style={{ fontSize: '0.75rem', color: '#e2a256' }}>
                  HUB ONLINE · 12ms RESPONSE
                </span>
                <span
                  className="mono"
                  style={{
                    fontSize: '0.75rem',
                    padding: '4px 10px',
                    borderRadius: '999px',
                    background: 'rgba(255,255,255,0.08)',
                  }}
                >
                  {estimatedLoadW} W ACTIVE DRAW
                </span>
              </div>

              <div className="room-canvas__zone-grid">
                <div className="zone-node">
                  <span className="zone-node__label">Lighting Ambience</span>
                  <span className="zone-node__val">
                    {lighting === 0 ? 'All Off' : `${lighting}% Warm Dim`}
                  </span>
                </div>
                <div className="zone-node">
                  <span className="zone-node__label">Window Shades</span>
                  <span className="zone-node__val">
                    {curtains === 0
                      ? 'Closed (Privacy)'
                      : curtains === 100
                        ? 'Fully Open'
                        : `${curtains}% Open`}
                  </span>
                </div>
                <div className="zone-node">
                  <span className="zone-node__label">HVAC Cooling</span>
                  <span className="zone-node__val">{temperature}°C Auto Fan</span>
                </div>
                <div className="zone-node">
                  <span className="zone-node__label">Perimeter &amp; Lock</span>
                  <span className="zone-node__val">{security}</span>
                </div>
              </div>
            </div>

            <div className="visualizer-footer">
              <span>Works across touch wall panels, mobile apps, and voice assistants.</span>
              <a href="#contact" className="btn btn--brass">
                Test in Showroom
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
