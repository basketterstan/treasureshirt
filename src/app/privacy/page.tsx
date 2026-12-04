import { Metadata } from 'next';
export const metadata: Metadata = { title: 'Privacybeleid — Treasureshirt' };

export default function PrivacyPage() {
  return (
    <section style={{ paddingTop: '8rem', maxWidth: '700px' }}>
      <p className="section-label">Juridisch</p>
      <h1 className="section-title">Privacy<em>beleid</em></h1>
      <div className="divider" />
      <div style={{ color: 'var(--gray)', lineHeight: 2, fontStyle: 'italic' }}>
        <p>Treasureshirt hecht veel belang aan de bescherming van uw persoonsgegevens en verwerkt deze conform de Algemene Verordening Gegevensbescherming (AVG/GDPR).</p>
        <br />
        <h3 style={{ color: 'var(--white)', fontStyle: 'normal', fontSize: '1rem', letterSpacing: '.1em', marginBottom: '.5rem' }}>Welke gegevens verzamelen we?</h3>
        <p>We verzamelen naam, e-mailadres en bestelgegevens die noodzakelijk zijn voor het verwerken van uw bestelling.</p>
        <br />
        <h3 style={{ color: 'var(--white)', fontStyle: 'normal', fontSize: '1rem', letterSpacing: '.1em', marginBottom: '.5rem' }}>Hoe gebruiken we uw gegevens?</h3>
        <p>Uw gegevens worden uitsluitend gebruikt voor het verwerken van bestellingen, klantenservice en, indien u hiermee instemt, voor marketingberichten.</p>
        <br />
        <h3 style={{ color: 'var(--white)', fontStyle: 'normal', fontSize: '1rem', letterSpacing: '.1em', marginBottom: '.5rem' }}>Uw rechten</h3>
        <p>U heeft het recht op inzage, correctie en verwijdering van uw persoonsgegevens. Neem contact op via info@treasureshirt.be.</p>
      </div>
    </section>
  );
}
