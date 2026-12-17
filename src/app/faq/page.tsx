import Link from 'next/link';

const FAQS = [
  {
    vraag: 'Hoe lang duurt levering?',
    antwoord: 'We leveren in België en Nederland. Gemiddelde levertijd is 3–5 werkdagen na verwerking van je bestelling.',
  },
  {
    vraag: 'Kan ik mijn bestelling retourneren?',
    antwoord: 'Ja, je hebt 14 dagen retourrecht. Stuur ons een berichtje via de contactpagina of mail naar contact@treasureshirt.com. We regelen het verder.',
  },
  {
    vraag: 'Wat zijn de bezorgkosten?',
    antwoord: 'Bezorgkosten worden berekend bij het afrekenen en zijn afhankelijk van je locatie. Voor bestellingen in België en Nederland hanteren we een vast tarief.',
  },
  {
    vraag: 'Welke maten zijn beschikbaar?',
    antwoord: 'Onze kleding is beschikbaar in XS t/m XXL voor volwassenen, en in kindermaten. Raadpleeg de maatgids voor exacte afmetingen.',
  },
  {
    vraag: 'Zijn de producten gelimiteerd?',
    antwoord: 'Ja! Drop-producten zijn gelimiteerd en beschikbaar zolang de voorraad strekt. The Original-lijn is altijd beschikbaar.',
  },
  {
    vraag: 'Hoe worden de shirts geperst?',
    antwoord: 'Elk stuk wordt met de hand geperst in Landen, België. We werken met kwaliteitsdruk op duurzame kleding — geen massaproductie.',
  },
  {
    vraag: 'Kan ik ook kleding laten bedrukken voor mijn club of bedrijf?',
    antwoord: 'Zeker! We drukken teamkledij op maat vanaf 10 stuks. Neem contact op voor een persoonlijke offerte.',
  },
  {
    vraag: 'Hoe volg ik mijn bestelling op?',
    antwoord: 'Na verwerking ontvang je een bevestigingsmail met tracking informatie. Heb je vragen? Stuur ons gerust een bericht.',
  },
];

export default function FaqPage() {
  return (
    <section style={{ paddingTop: '8rem', paddingBottom: '6rem', paddingLeft: 'var(--pad)', paddingRight: 'var(--pad)', maxWidth: '860px', margin: '0 auto', minHeight: '100vh' }}>
      <span className="section-label">Hulp</span>
      <h1 className="page-hero-title" style={{ marginBottom: '3rem' }}>Veelgestelde vragen</h1>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
        {FAQS.map((faq, i) => (
          <div key={i} style={{ borderTop: '1px solid rgba(0,0,0,.1)', padding: '1.5rem 0' }}>
            <p style={{ fontWeight: 700, fontSize: '1rem', letterSpacing: '.01em', marginBottom: '.6rem' }}>{faq.vraag}</p>
            <p style={{ color: 'var(--text-muted)', fontSize: '.92rem', lineHeight: '1.75' }}>{faq.antwoord}</p>
          </div>
        ))}
        <div style={{ borderTop: '1px solid rgba(0,0,0,.1)', paddingTop: '2.5rem', marginTop: '.5rem' }}>
          <p style={{ color: 'var(--text-muted)', fontSize: '.92rem' }}>
            Staat jouw vraag er niet bij?{' '}
            <Link href="/contact" style={{ color: 'var(--text)', textDecoration: 'underline', textUnderlineOffset: '3px' }}>
              Stuur ons een bericht
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}
