import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = { title: 'Clubs & Verenigingen — Treasureshirt' };

const TSHIRT_COLORS = ['Wit', 'Zwart', 'Navy', 'Royal blauw', 'Rood', 'Groen', 'Grijs', 'Oranje', 'Bordeaux', 'Geel'];
const HOODIE_COLORS = ['Zwart', 'Navy', 'Grijs', 'Rood', 'Royal blauw', 'Groen', 'Bordeaux', 'Wit'];
const SIZES_ADULT   = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'];
const SIZES_KIDS    = ['3-4j', '5-6j', '7-8j', '9-11j', '12-14j'];

export default function ClubsPage() {
  return (
    <>
      {/* HERO */}
      <section style={{ paddingTop: '8rem', paddingBottom: '4rem', background: 'var(--bg)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 2rem' }}>
          <p className="section-label">Op maat voor jouw groep</p>
          <h1 className="section-title" style={{ maxWidth: '640px' }}>
            Teamkledij voor clubs<br />
            <em>en verenigingen</em>
          </h1>
          <div className="divider" />
          <p style={{ maxWidth: '560px', lineHeight: 1.8, color: 'var(--muted)', marginTop: '1.5rem', fontSize: '1.05rem' }}>
            Van sportclub tot fanclub, van jeugdbeweging tot bedrijfsuitje — wij drukken jullie logo of ontwerp op kwaliteitsvolle kledij. Kleine en grote aantallen welkom, scherpe groepsprijs vanaf 10 stuks.
          </p>
          <div style={{ display: 'flex', gap: '1rem', marginTop: '2.5rem', flexWrap: 'wrap' }}>
            <Link href="/contact" className="btn btn-filled">Vraag een offerte</Link>
            <a href="tel:+32468574374" className="btn" style={{ border: '1px solid rgba(0,0,0,.15)', color: 'var(--text)' }}>0468 57 43 74</a>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section style={{ background: 'var(--bg2)', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="section-label">Ons gamma</p>
          <h2 className="section-title">Beschikbare kledingstukken</h2>
          <div className="divider" />
          <p style={{ color: 'var(--muted)', marginTop: '1rem', marginBottom: '3rem', maxWidth: '580px', lineHeight: 1.75 }}>
            Hieronder vind je onze standaardmodellen voor clubkledij. Jouw logo of ontwerp wordt er rechtstreeks op geperst — volledig kleurecht en wasbestendig.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>

            {/* T-SHIRT WK302 */}
            <div className="club-product-card">
              <div className="club-product-img dark-card" style={{ fontSize: '5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '220px' }}>
                👕
              </div>
              <div className="club-product-info">
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '.75rem', marginBottom: '.5rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--dark)' }}>T-shirt</h3>
                  <span style={{ fontSize: '.75rem', background: 'var(--accent)', color: '#fff', padding: '.15rem .6rem', borderRadius: '2px', letterSpacing: '.05em', fontWeight: 600 }}>WK302 / WK3020</span>
                </div>
                <p style={{ color: 'var(--muted)', fontSize: '.9rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                  Klassiek unisex T-shirt in 100% ringgesponnen katoen (180g/m²). Verstevigde halsband, dubbele naad aan mouwen en zoom. Ideaal voor sportclubs, events en teamoutfits.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.75rem', fontSize: '.82rem' }}>
                  <div>
                    <p style={{ fontWeight: 600, color: 'var(--dark)', marginBottom: '.3rem' }}>Maten volwassenen</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.3rem' }}>
                      {SIZES_ADULT.map(s => (
                        <span key={s} style={{ padding: '.2rem .5rem', border: '1px solid rgba(0,0,0,.12)', borderRadius: '3px', fontSize: '.75rem', color: 'var(--muted)' }}>{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, color: 'var(--dark)', marginBottom: '.3rem' }}>Maten kinderen</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.3rem' }}>
                      {SIZES_KIDS.map(s => (
                        <span key={s} style={{ padding: '.2rem .5rem', border: '1px solid rgba(0,0,0,.12)', borderRadius: '3px', fontSize: '.75rem', color: 'var(--muted)' }}>{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: '1rem' }}>
                  <p style={{ fontWeight: 600, color: 'var(--dark)', marginBottom: '.5rem', fontSize: '.82rem' }}>Beschikbare kleuren</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.3rem' }}>
                    {TSHIRT_COLORS.map(c => (
                      <span key={c} style={{ padding: '.2rem .6rem', background: 'rgba(0,0,0,.05)', borderRadius: '3px', fontSize: '.75rem', color: 'var(--muted)' }}>{c}</span>
                    ))}
                    <span style={{ padding: '.2rem .6rem', background: 'rgba(0,0,0,.05)', borderRadius: '3px', fontSize: '.75rem', color: 'var(--muted)' }}>+ meer</span>
                  </div>
                </div>
              </div>
            </div>

            {/* HOODIE IB402 */}
            <div className="club-product-card">
              <div className="club-product-img red-card" style={{ fontSize: '5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', height: '220px' }}>
                🧥
              </div>
              <div className="club-product-info">
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '.75rem', marginBottom: '.5rem' }}>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--dark)' }}>Hoodie</h3>
                  <span style={{ fontSize: '.75rem', background: 'var(--accent)', color: '#fff', padding: '.15rem .6rem', borderRadius: '2px', letterSpacing: '.05em', fontWeight: 600 }}>IB402</span>
                </div>
                <p style={{ color: 'var(--muted)', fontSize: '.9rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>
                  Comfortabele unisex hoodie met grote kangoeroezak en verstelbare capuchon. 80% katoen / 20% polyester (280g/m²). Strak silhouet, ideaal voor clubs en verenigingen die iets warmer willen uitpakken.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '.75rem', fontSize: '.82rem' }}>
                  <div>
                    <p style={{ fontWeight: 600, color: 'var(--dark)', marginBottom: '.3rem' }}>Maten volwassenen</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.3rem' }}>
                      {SIZES_ADULT.map(s => (
                        <span key={s} style={{ padding: '.2rem .5rem', border: '1px solid rgba(0,0,0,.12)', borderRadius: '3px', fontSize: '.75rem', color: 'var(--muted)' }}>{s}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p style={{ fontWeight: 600, color: 'var(--dark)', marginBottom: '.3rem' }}>Maten kinderen</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.3rem' }}>
                      {SIZES_KIDS.map(s => (
                        <span key={s} style={{ padding: '.2rem .5rem', border: '1px solid rgba(0,0,0,.12)', borderRadius: '3px', fontSize: '.75rem', color: 'var(--muted)' }}>{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div style={{ marginTop: '1rem' }}>
                  <p style={{ fontWeight: 600, color: 'var(--dark)', marginBottom: '.5rem', fontSize: '.82rem' }}>Beschikbare kleuren</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.3rem' }}>
                    {HOODIE_COLORS.map(c => (
                      <span key={c} style={{ padding: '.2rem .6rem', background: 'rgba(0,0,0,.05)', borderRadius: '3px', fontSize: '.75rem', color: 'var(--muted)' }}>{c}</span>
                    ))}
                    <span style={{ padding: '.2rem .6rem', background: 'rgba(0,0,0,.05)', borderRadius: '3px', fontSize: '.75rem', color: 'var(--muted)' }}>+ meer</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* OTHER PRODUCTS */}
          <div style={{ marginTop: '3rem', padding: '2rem 2.5rem', background: 'var(--bg)', border: '1px solid rgba(0,0,0,.07)', borderLeft: '4px solid var(--accent)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '.75rem' }}>Andere producten ook mogelijk</h3>
            <p style={{ color: 'var(--muted)', lineHeight: 1.75, fontSize: '.9rem', marginBottom: '1rem' }}>
              Naast T-shirts en hoodies kunnen we ook andere kledingstukken en accessoires bedrukken. Neem contact op voor de mogelijkheden:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem' }}>
              {['Werkbroeken', 'Shorten', 'Poloshirts', 'Sweaters', 'Softshells', 'Fleeces', 'Vesten', 'Zakjes / tassen', 'Schorten', 'Caps', 'Mutsen', 'Sokken'].map(item => (
                <span key={item} style={{ padding: '.35rem .85rem', border: '1px solid rgba(201,75,45,.25)', color: 'var(--accent)', borderRadius: '3px', fontSize: '.8rem', fontWeight: 500 }}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: '5rem 2rem', background: 'var(--bg)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="section-label">Hoe werkt het?</p>
          <h2 className="section-title">Zo eenvoudig</h2>
          <div className="divider" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', marginTop: '2.5rem' }}>
            {[
              { n: '01', title: 'Neem contact op', text: 'Mail of bel ons met je idee, het aantal stuks en het gewenste model.' },
              { n: '02', title: 'Ontwerp & offerte', text: 'Wij maken een vrijblijvende offerte en kunnen je helpen met het ontwerp als je dat wenst.' },
              { n: '03', title: 'Goedkeuring', text: 'Je krijgt een digitaal voorbeeld ter goedkeuring voor we in productie gaan.' },
              { n: '04', title: 'Levering', text: 'Jouw kledij wordt afgeleverd of kan worden afgehaald. Levertijd: 7–14 werkdagen.' },
            ].map(step => (
              <div key={step.n} style={{ padding: '1.75rem', background: 'var(--bg2)', border: '1px solid rgba(0,0,0,.07)' }}>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--accent)', opacity: .4, lineHeight: 1, marginBottom: '1rem' }}>{step.n}</div>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '.5rem' }}>{step.title}</h3>
                <p style={{ fontSize: '.85rem', color: 'var(--muted)', lineHeight: 1.7 }}>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--accent)', padding: '4rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>Klaar om te starten?</h2>
        <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: '2rem', fontSize: '1rem' }}>
          Stuur ons een berichtje of bel gerust — we helpen je graag verder.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/contact" style={{ background: '#fff', color: 'var(--accent)', padding: '.85rem 2rem', fontWeight: 700, fontSize: '.9rem', textDecoration: 'none', letterSpacing: '.04em' }}>
            Stuur een bericht
          </Link>
          <a href="tel:+32468574374" style={{ background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,.5)', padding: '.85rem 2rem', fontWeight: 600, fontSize: '.9rem', textDecoration: 'none', letterSpacing: '.04em' }}>
            0468 57 43 74
          </a>
        </div>
      </section>
    </>
  );
}
