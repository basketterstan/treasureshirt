'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function SuccessPage() {
  useEffect(() => {
    localStorage.removeItem('ts_cart');
  }, []);

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6rem 1.5rem', textAlign: 'center' }}>
      <div>
        <p style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>✓</p>
        <p className="section-label">Betaling geslaagd</p>
        <h1 className="section-title">Bedankt voor je <em>bestelling!</em></h1>
        <div className="divider" style={{ margin: '2rem auto' }} />
        <p style={{ color: 'var(--gray)', fontStyle: 'italic', marginBottom: '2.5rem', maxWidth: '400px' }}>
          Je bestelling is ontvangen en wordt zo snel mogelijk verwerkt. Je ontvangt een bevestiging per e-mail.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/mijn-bestellingen" className="btn">Mijn bestellingen</Link>
          <Link href="/shop" className="btn btn-filled">Verder winkelen</Link>
        </div>
      </div>
    </div>
  );
}
