import Link from 'next/link';

export default function CancelPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6rem 1.5rem', textAlign: 'center' }}>
      <div>
        <p style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--gray)' }}>✕</p>
        <p className="section-label">Betaling geannuleerd</p>
        <h1 className="section-title">Bestelling <em>geannuleerd</em></h1>
        <div className="divider" style={{ margin: '2rem auto' }} />
        <p style={{ color: 'var(--gray)', fontStyle: 'italic', marginBottom: '2.5rem', maxWidth: '400px' }}>
          Je betaling is niet doorgegaan. Je winkelwagen is bewaard — probeer het opnieuw wanneer je wilt.
        </p>
        <Link href="/shop" className="btn btn-filled">Terug naar de collectie</Link>
      </div>
    </div>
  );
}
