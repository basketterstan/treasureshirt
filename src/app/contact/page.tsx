'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section style={{ paddingTop: '8rem', minHeight: '100vh' }}>
      <p className="section-label">Neem Contact Op</p>
      <h1 className="section-title">Contact</h1>
      <div className="divider" />

      <div className="contact-grid" style={{ marginTop: '4rem' }}>
        <div className="contact-info">
          <p className="section-label">Bereikbaarheid</p>
          <h2 className="section-title">Hoe kunnen we <em>helpen?</em></h2>
          <div className="divider" />
          <p>We staan altijd klaar om al uw vragen te beantwoorden. Of het nu gaat om maatadvies, leveringsinformatie of andere vragen — ons team helpt u graag verder.</p>
          <div className="contact-detail">
            <div className="contact-detail-item">
              <span>✉</span>
              <a href="mailto:contact@treasureshirt.com">contact@treasureshirt.com</a>
            </div>
            <div className="contact-detail-item">
              <span>📍</span>
              <p>België</p>
            </div>
            <div className="contact-detail-item">
              <span>📸</span>
              <a href="https://www.instagram.com/treasure.shirt" target="_blank" rel="noopener">@treasure.shirt</a>
            </div>
          </div>
        </div>

        <div>
          {submitted ? (
            <div style={{ padding: '3rem 0' }}>
              <p style={{ color: 'var(--gold)', fontSize: '1rem', letterSpacing: '.1em', marginBottom: '.75rem' }}>Bericht verstuurd</p>
              <p style={{ color: 'var(--gray)', fontStyle: 'italic' }}>We nemen snel contact op!</p>
            </div>
          ) : (
            <form
              className="contact-form"
              onSubmit={e => { e.preventDefault(); setSubmitted(true); }}
            >
              <div className="form-group">
                <label>Naam</label>
                <input type="text" required placeholder="Jouw naam" />
              </div>
              <div className="form-group">
                <label>E-mail</label>
                <input type="email" required placeholder="jouw@email.com" />
              </div>
              <div className="form-group">
                <label>Bericht</label>
                <textarea required placeholder="Hoe kunnen we je helpen?" />
              </div>
              <button type="submit" className="btn btn-filled">
                Verstuur Bericht
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
