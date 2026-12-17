import Link from 'next/link';

export default function VerzendingPage() {
  return (
    <section style={{ paddingTop: '8rem', paddingBottom: '6rem', paddingLeft: 'var(--pad)', paddingRight: 'var(--pad)', maxWidth: '860px', margin: '0 auto', minHeight: '100vh' }}>
      <span className="section-label">Hulp</span>
      <h1 className="page-hero-title" style={{ marginBottom: '3rem' }}>Verzending & levering</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        <div style={{ borderTop: '1px solid rgba(0,0,0,.1)', padding: '1.5rem 0' }}>
          <p style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '.6rem' }}>Waar lever je af?</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '.92rem', lineHeight: '1.75' }}>
            We leveren in België en Nederland. Andere bestemmingen op aanvraag — neem contact op.
          </p>
        </div>

        <div style={{ borderTop: '1px solid rgba(0,0,0,.1)', padding: '1.5rem 0' }}>
          <p style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '.6rem' }}>Hoe lang duurt levering?</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '.92rem', lineHeight: '1.75' }}>
            Gemiddelde levertijd is 3–5 werkdagen na verwerking van je bestelling. Drop-producten worden
            verwerkt na sluiting van de drop. The Original-producten worden zo snel mogelijk verzonden.
          </p>
        </div>

        <div style={{ borderTop: '1px solid rgba(0,0,0,.1)', padding: '1.5rem 0' }}>
          <p style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '.6rem' }}>Wat zijn de verzendkosten?</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '.92rem', lineHeight: '1.75' }}>
            Verzendkosten worden berekend bij het afrekenen. We hanteren een vast tarief voor België en Nederland.
            Ophalen ter plaatse in Landen is ook mogelijk — neem contact op om een afspraak te maken.
          </p>
        </div>

        <div style={{ borderTop: '1px solid rgba(0,0,0,.1)', padding: '1.5rem 0' }}>
          <p style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '.6rem' }}>Hoe volg ik mijn bestelling op?</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '.92rem', lineHeight: '1.75' }}>
            Na verwerking ontvang je een bevestigingsmail. Heb je vragen over je bestelling?
            Stuur ons een berichtje via de contactpagina of bel ons op 0468 57 43 74.
          </p>
        </div>

        <div style={{ borderTop: '1px solid rgba(0,0,0,.1)', padding: '1.5rem 0' }}>
          <p style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '.6rem' }}>Ophalen in Landen</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '.92rem', lineHeight: '1.75' }}>
            Je kan je bestelling ook afhalen in Landen, België. Neem contact op om een afspraak te maken.
            Zo bespaar je de verzendkosten en kan je meteen controleren of alles klopt.
          </p>
        </div>

        <div style={{ borderTop: '1px solid rgba(0,0,0,.1)', borderBottom: '1px solid rgba(0,0,0,.1)', padding: '1.5rem 0' }}>
          <p style={{ fontWeight: 700, fontSize: '1rem', marginBottom: '.6rem' }}>Clubs & grote bestellingen</p>
          <p style={{ color: 'var(--text-muted)', fontSize: '.92rem', lineHeight: '1.75' }}>
            Voor clubbestellingen gelden aangepaste levertijden (7–14 werkdagen). Levering of ophalen zijn
            beide mogelijk. Contacteer ons voor meer info.
          </p>
        </div>

        <div style={{ paddingTop: '2.5rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '.92rem' }}>
            Nog vragen?{' '}
            <Link href="/contact" style={{ color: 'var(--text)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              Stuur ons een bericht
            </Link>
            {' '}of bel{' '}
            <a href="tel:+32468574374" style={{ color: 'var(--text)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              0468 57 43 74
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
