import { Metadata } from 'next';
export const metadata: Metadata = { title: 'Algemene Voorwaarden — Treasureshirt' };

export default function VoorwaardenPage() {
  return (
    <section style={{ paddingTop: '8rem', maxWidth: '700px' }}>
      <p className="section-label">Juridisch</p>
      <h1 className="section-title">Algemene <em>Voorwaarden</em></h1>
      <div className="divider" />
      <div style={{ color: 'var(--gray)', lineHeight: 2, fontStyle: 'italic' }}>
        <p>Deze algemene voorwaarden zijn van toepassing op alle bestellingen geplaatst via treasureshirt.be.</p>
        <br />
        <h3 style={{ color: 'var(--white)', fontStyle: 'normal', fontSize: '1rem', letterSpacing: '.1em', marginBottom: '.5rem' }}>Bestelling & Betaling</h3>
        <p>Alle prijzen zijn inclusief BTW. Betaling geschiedt via Stripe. Een bestelling is pas definitief na ontvangst van de betalingsbevestiging.</p>
        <br />
        <h3 style={{ color: 'var(--white)', fontStyle: 'normal', fontSize: '1rem', letterSpacing: '.1em', marginBottom: '.5rem' }}>Levering</h3>
        <p>Leveringen worden verwerkt binnen 2–5 werkdagen na bevestiging van de betaling.</p>
        <br />
        <h3 style={{ color: 'var(--white)', fontStyle: 'normal', fontSize: '1rem', letterSpacing: '.1em', marginBottom: '.5rem' }}>Herroepingsrecht</h3>
        <p>U heeft het recht om uw bestelling binnen 14 dagen na ontvangst te annuleren zonder opgave van reden.</p>
      </div>
    </section>
  );
}
