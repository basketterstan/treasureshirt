'use client';

import { useState } from 'react';

const CONTACT_FN = 'https://sendcontact-kelvdlqp7a-uc.a.run.app';

export default function ContactPage() {
  const [naam, setNaam] = useState('');
  const [email, setEmail] = useState('');
  const [bericht, setBericht] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await fetch(CONTACT_FN, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ naam, email, bericht }),
      });
      const json = await res.json();
      if (json.error) throw new Error(json.error);
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Versturen mislukt, probeer opnieuw.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={{ paddingTop: '8rem', paddingBottom: '6rem', paddingLeft: 'var(--pad)', paddingRight: 'var(--pad)', maxWidth: 'var(--max)', margin: '0 auto', minHeight: '100vh' }}>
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
              <span>📞</span>
              <a href="tel:+32468574374">0468 57 43 74</a>
            </div>
            <div className="contact-detail-item">
              <span>📍</span>
              <p>Landen, België</p>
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
              <p style={{ color: 'var(--accent)', fontSize: '1rem', letterSpacing: '.1em', marginBottom: '.75rem' }}>Bericht verstuurd ✓</p>
              <p style={{ color: 'var(--muted)', fontStyle: 'italic' }}>We nemen snel contact op!</p>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Naam</label>
                <input type="text" required placeholder="Jouw naam" value={naam} onChange={e => setNaam(e.target.value)} />
              </div>
              <div className="form-group">
                <label>E-mail</label>
                <input type="email" required placeholder="jouw@email.com" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div className="form-group">
                <label>Bericht</label>
                <textarea required placeholder="Hoe kunnen we je helpen?" value={bericht} onChange={e => setBericht(e.target.value)} />
              </div>
              {error && <p style={{ color: '#e74c3c', fontSize: '.82rem', fontStyle: 'italic' }}>{error}</p>}
              <button type="submit" className="btn btn-filled" disabled={loading}>
                {loading ? 'Versturen...' : 'Verstuur Bericht'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
