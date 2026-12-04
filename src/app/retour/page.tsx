import { Metadata } from 'next';
export const metadata: Metadata = { title: 'Retourbeleid — Treasureshirt' };

export default function RetourPage() {
  return (
    <section style={{ paddingTop: '8rem', maxWidth: '700px' }}>
      <p className="section-label">Juridisch</p>
      <h1 className="section-title">Retour<em>beleid</em></h1>
      <div className="divider" />
      <div style={{ color: 'var(--gray)', lineHeight: 2, fontStyle: 'italic' }}>
        <p>We willen dat u volledig tevreden bent met uw aankoop. Indien u niet tevreden bent, kunt u het artikel binnen 14 dagen retourneren.</p>
        <br />
        <h3 style={{ color: 'var(--white)', fontStyle: 'normal', fontSize: '1rem', letterSpacing: '.1em', marginBottom: '.5rem' }}>Voorwaarden voor retour</h3>
        <p>Artikelen dienen ongedragen, ongewassen en met originele labels te worden teruggestuurd. Artikelen in promotie of sale zijn uitgesloten van retour.</p>
        <br />
        <h3 style={{ color: 'var(--white)', fontStyle: 'normal', fontSize: '1rem', letterSpacing: '.1em', marginBottom: '.5rem' }}>Hoe retourneren?</h3>
        <p>Stuur een e-mail naar info@treasureshirt.be met uw ordernummer en de reden van retour. Wij sturen u de retourinstructies.</p>
        <br />
        <h3 style={{ color: 'var(--white)', fontStyle: 'normal', fontSize: '1rem', letterSpacing: '.1em', marginBottom: '.5rem' }}>Terugbetaling</h3>
        <p>Na ontvangst en controle van het retourartikel, wordt het bedrag binnen 14 dagen teruggestort op uw rekening.</p>
      </div>
    </section>
  );
}
