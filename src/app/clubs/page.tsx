'use client';

import Link from 'next/link';
import { useState } from 'react';

// WK302 — solid colors
const WK302_COLORS = [
  { key: 'WHITE',       label: 'Wit',         hex: '#f5f5f5' },
  { key: 'BLACK',       label: 'Zwart',       hex: '#111111' },
  { key: 'NAVY',        label: 'Navy',        hex: '#1a2a4a' },
  { key: 'ROYALBLUE',   label: 'Royal blauw', hex: '#4169e1' },
  { key: 'RED',         label: 'Rood',        hex: '#c0392b' },
  { key: 'FORESTGREEN', label: 'Groen',       hex: '#2e6b3e' },
  { key: 'OXFORDGREY',  label: 'Oxford grijs',hex: '#6b6b6b' },
  { key: 'DARKGREY',    label: 'Donker grijs',hex: '#3d3d3d' },
];

// WK3020 — two-tone colors
const WK3020_COLORS = [
  { key: 'WHITE-NAVY',               label: 'Wit / Navy' },
  { key: 'OXFORDGREY-BLACK',         label: 'Grijs / Zwart' },
  { key: 'BLACK-KELLYGREEN',         label: 'Zwart / Groen' },
  { key: 'BLACK-RED',                label: 'Zwart / Rood' },
  { key: 'BLACK-ORANGE',             label: 'Zwart / Oranje' },
  { key: 'BLACK-YELLOW',             label: 'Zwart / Geel' },
  { key: 'BLACK-SILVER',             label: 'Zwart / Zilver' },
  { key: 'NAVY-LIGHTROYALBLUE',      label: 'Navy / Royal blauw' },
  { key: 'NAVY-SILVER',              label: 'Navy / Zilver' },
  { key: 'NAVY-FLUORESCENTORANGE',   label: 'Navy / Fluo oranje' },
  { key: 'NAVY-FLUORESCENTYELLOW',   label: 'Navy / Fluo geel' },
];

const WK3020_SWATCH: Record<string, [string, string]> = {
  'WHITE-NAVY':             ['#f5f5f5', '#1a2a4a'],
  'OXFORDGREY-BLACK':       ['#8a8a8a', '#111'],
  'BLACK-KELLYGREEN':       ['#111', '#2e8b57'],
  'BLACK-RED':              ['#111', '#c0392b'],
  'BLACK-ORANGE':           ['#111', '#e67e22'],
  'BLACK-YELLOW':           ['#111', '#f1c40f'],
  'BLACK-SILVER':           ['#111', '#bdc3c7'],
  'NAVY-LIGHTROYALBLUE':    ['#1a2a4a', '#4169e1'],
  'NAVY-SILVER':            ['#1a2a4a', '#bdc3c7'],
  'NAVY-FLUORESCENTORANGE': ['#1a2a4a', '#ff6600'],
  'NAVY-FLUORESCENTYELLOW': ['#1a2a4a', '#ccff00'],
};

const SIZES_ADULT = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '3XL', '4XL'];
const SIZES_KIDS  = ['3-4j', '5-6j', '7-8j', '9-11j', '12-14j'];
const HOODIE_COLORS = ['Zwart', 'Navy', 'Grijs', 'Rood', 'Royal blauw', 'Groen', 'Bordeaux', 'Wit'];

function PhotoViewer({ src, alt }: { src: string; alt: string }) {
  return (
    <div style={{ background: '#f0f0f0', borderRadius: '4px', overflow: 'hidden', aspectRatio: '4/5' }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
    </div>
  );
}

function ViewToggle({ view, setView, options }: { view: string; setView: (v: string) => void; options: { key: string; label: string }[] }) {
  return (
    <div style={{ display: 'flex', gap: '.5rem', marginTop: '.75rem' }}>
      {options.map(o => (
        <button
          key={o.key}
          onClick={() => setView(o.key)}
          style={{
            padding: '.35rem .85rem', fontSize: '.78rem', cursor: 'pointer',
            border: '1px solid rgba(0,0,0,.15)', borderRadius: '3px',
            fontWeight: view === o.key ? 700 : 400,
            background: view === o.key ? 'var(--dark)' : 'transparent',
            color: view === o.key ? '#fff' : 'var(--muted)',
          }}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

export default function ClubsPage() {
  const [wk302Color, setWk302Color] = useState('WHITE');
  const [wk302View, setWk302View] = useState('front');
  const [wk3020Color, setWk3020Color] = useState('WHITE-NAVY');
  const [wk3020View, setWk3020View] = useState('front');

  const wk302Src = `/images/wk302/PS_WK302${wk302View === 'back' ? '-B' : ''}_${wk302Color}.png`;
  const wk3020Suffix = wk3020View === 'back' ? '-B' : wk3020View === 'slim' ? '-S' : '';
  const wk3020Src = `/images/wk3020/HD_PS_WK3020${wk3020Suffix}_${wk3020Color}.jpg`;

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

      {/* WK302 */}
      <section style={{ background: 'var(--bg2)', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="section-label">T-shirt · effen</p>
          <h2 className="section-title">WK302</h2>
          <div className="divider" />
          <p style={{ color: 'var(--muted)', marginTop: '1rem', marginBottom: '3rem', maxWidth: '580px', lineHeight: 1.75 }}>
            Klassiek unisex T-shirt in 100% ringgesponnen katoen (180g/m²). Verstevigde halsband, dubbele naad aan mouwen en zoom. Beschikbaar in 8 effen kleuren.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
            <div>
              <PhotoViewer src={wk302Src} alt={`WK302 ${wk302Color}`} />
              <ViewToggle
                view={wk302View}
                setView={setWk302View}
                options={[{ key: 'front', label: 'Voorzijde' }, { key: 'back', label: 'Achterzijde' }]}
              />
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '.75rem' }}>Kleuren</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', marginBottom: '2rem' }}>
                {WK302_COLORS.map(c => (
                  <button
                    key={c.key}
                    title={c.label}
                    onClick={() => setWk302Color(c.key)}
                    style={{
                      width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', padding: 0,
                      background: c.hex,
                      border: wk302Color === c.key ? '3px solid var(--accent)' : '2px solid rgba(0,0,0,.18)',
                      outline: 'none',
                    }}
                  />
                ))}
              </div>
              <p style={{ fontSize: '.85rem', color: 'var(--muted)', marginBottom: '1.5rem' }}>
                Geselecteerd: <strong style={{ color: 'var(--dark)' }}>{WK302_COLORS.find(c => c.key === wk302Color)?.label}</strong>
              </p>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '.5rem' }}>Maten volwassenen</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.3rem', marginBottom: '1.25rem' }}>
                {SIZES_ADULT.map(s => (
                  <span key={s} style={{ padding: '.2rem .5rem', border: '1px solid rgba(0,0,0,.12)', borderRadius: '3px', fontSize: '.78rem', color: 'var(--muted)' }}>{s}</span>
                ))}
              </div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '.5rem' }}>Maten kinderen</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.3rem', marginBottom: '2rem' }}>
                {SIZES_KIDS.map(s => (
                  <span key={s} style={{ padding: '.2rem .5rem', border: '1px solid rgba(0,0,0,.12)', borderRadius: '3px', fontSize: '.78rem', color: 'var(--muted)' }}>{s}</span>
                ))}
              </div>
              <div style={{ padding: '1.25rem', background: 'var(--bg)', border: '1px solid rgba(0,0,0,.07)', borderLeft: '4px solid var(--accent)', fontSize: '.85rem', lineHeight: 1.7, color: 'var(--muted)' }}>
                <strong style={{ color: 'var(--dark)' }}>Jouw druk erop?</strong><br />
                Stuur ons je logo of ontwerp — wij persen het er kleurecht op. Scherpe prijs vanaf 10 stuks.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WK3020 */}
      <section style={{ background: 'var(--bg)', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="section-label">T-shirt · tweekleurig</p>
          <h2 className="section-title">WK3020</h2>
          <div className="divider" />
          <p style={{ color: 'var(--muted)', marginTop: '1rem', marginBottom: '3rem', maxWidth: '580px', lineHeight: 1.75 }}>
            Sportiever model met contrasterende kleurpanelen — 100% ringgesponnen katoen (180g/m²). Verkrijgbaar in 11 tweekleurige combinaties, ook in slim fit.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
            <div>
              <PhotoViewer src={wk3020Src} alt={`WK3020 ${wk3020Color}`} />
              <ViewToggle
                view={wk3020View}
                setView={setWk3020View}
                options={[
                  { key: 'front', label: 'Voorzijde' },
                  { key: 'slim', label: 'Slim fit' },
                  { key: 'back', label: 'Achterzijde' },
                ]}
              />
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '.75rem' }}>Kleurcombo&apos;s</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', marginBottom: '2rem' }}>
                {WK3020_COLORS.map(c => {
                  const [c1, c2] = WK3020_SWATCH[c.key] ?? ['#999', '#333'];
                  return (
                    <button
                      key={c.key}
                      title={c.label}
                      onClick={() => setWk3020Color(c.key)}
                      style={{
                        width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', padding: 0,
                        background: `linear-gradient(135deg, ${c1} 50%, ${c2} 50%)`,
                        border: wk3020Color === c.key ? '3px solid var(--accent)' : '2px solid rgba(0,0,0,.12)',
                        outline: 'none',
                      }}
                    />
                  );
                })}
              </div>
              <p style={{ fontSize: '.85rem', color: 'var(--muted)', marginBottom: '1.5rem' }}>
                Geselecteerd: <strong style={{ color: 'var(--dark)' }}>{WK3020_COLORS.find(c => c.key === wk3020Color)?.label}</strong>
              </p>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '.5rem' }}>Maten volwassenen</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.3rem', marginBottom: '1.25rem' }}>
                {SIZES_ADULT.map(s => (
                  <span key={s} style={{ padding: '.2rem .5rem', border: '1px solid rgba(0,0,0,.12)', borderRadius: '3px', fontSize: '.78rem', color: 'var(--muted)' }}>{s}</span>
                ))}
              </div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '.5rem' }}>Maten kinderen</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.3rem', marginBottom: '2rem' }}>
                {SIZES_KIDS.map(s => (
                  <span key={s} style={{ padding: '.2rem .5rem', border: '1px solid rgba(0,0,0,.12)', borderRadius: '3px', fontSize: '.78rem', color: 'var(--muted)' }}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOODIE */}
      <section style={{ background: 'var(--bg2)', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="section-label">Hoodie</p>
          <h2 className="section-title">IB402</h2>
          <div className="divider" />
          <p style={{ color: 'var(--muted)', marginTop: '1rem', marginBottom: '3rem', maxWidth: '580px', lineHeight: 1.75 }}>
            Comfortabele unisex hoodie met grote kangoeroezak en verstelbare capuchon. 80% katoen / 20% polyester (280g/m²). Strak silhouet, ideaal voor clubs en verenigingen die iets warmer willen uitpakken.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            <div style={{ padding: '2rem', background: 'var(--bg)', border: '1px solid rgba(0,0,0,.07)' }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '.75rem' }}>Beschikbare kleuren</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.4rem', marginBottom: '1.5rem' }}>
                {HOODIE_COLORS.map(c => (
                  <span key={c} style={{ padding: '.3rem .75rem', background: 'rgba(0,0,0,.05)', borderRadius: '3px', fontSize: '.8rem', color: 'var(--muted)' }}>{c}</span>
                ))}
                <span style={{ padding: '.3rem .75rem', background: 'rgba(0,0,0,.05)', borderRadius: '3px', fontSize: '.8rem', color: 'var(--muted)' }}>+ meer</span>
              </div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '.5rem' }}>Maten</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.3rem' }}>
                {[...SIZES_ADULT, ...SIZES_KIDS].map(s => (
                  <span key={s} style={{ padding: '.2rem .5rem', border: '1px solid rgba(0,0,0,.12)', borderRadius: '3px', fontSize: '.78rem', color: 'var(--muted)' }}>{s}</span>
                ))}
              </div>
            </div>
            <div style={{ padding: '2rem', background: 'var(--bg)', border: '1px solid rgba(0,0,0,.07)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '6rem', minHeight: '200px' }}>
              🧥
            </div>
          </div>
        </div>
      </section>

      {/* OTHER PRODUCTS */}
      <section style={{ background: 'var(--bg)', padding: '3rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ padding: '2rem 2.5rem', background: 'var(--bg2)', border: '1px solid rgba(0,0,0,.07)', borderLeft: '4px solid var(--accent)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--dark)', marginBottom: '.75rem' }}>Andere producten ook mogelijk</h3>
            <p style={{ color: 'var(--muted)', lineHeight: 1.75, fontSize: '.9rem', marginBottom: '1rem' }}>
              Naast T-shirts en hoodies kunnen we ook andere kledingstukken en accessoires bedrukken:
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
      <section style={{ padding: '5rem 2rem', background: 'var(--bg2)' }}>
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
              <div key={step.n} style={{ padding: '1.75rem', background: 'var(--bg)', border: '1px solid rgba(0,0,0,.07)' }}>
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
