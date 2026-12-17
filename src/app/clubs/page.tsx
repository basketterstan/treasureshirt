'use client';

import Link from 'next/link';
import { useState } from 'react';

// WK302
const WK302_COLORS = [
  { key: 'WHITE',       label: 'Wit',          hex: '#f5f5f5' },
  { key: 'BLACK',       label: 'Zwart',         hex: '#111111' },
  { key: 'NAVY',        label: 'Navy',           hex: '#292e38' },
  { key: 'ROYALBLUE',   label: 'Royal blauw',   hex: '#213b7f' },
  { key: 'RED',         label: 'Rood',           hex: '#c32036' },
  { key: 'FORESTGREEN', label: 'Forest Green',  hex: '#313c34' },
  { key: 'OXFORDGREY',  label: 'Oxford Grijs',  hex: '#6b6b6b' },
  { key: 'DARKGREY',    label: 'Donker Grijs',  hex: '#3f3c3c' },
];

// WK3020
const WK3020_COLORS = [
  { key: 'WHITE-NAVY',               label: 'Wit / Navy' },
  { key: 'OXFORDGREY-BLACK',         label: 'Oxford Grijs / Zwart' },
  { key: 'BLACK-KELLYGREEN',         label: 'Zwart / Kelly Green' },
  { key: 'BLACK-RED',                label: 'Zwart / Rood' },
  { key: 'BLACK-ORANGE',             label: 'Zwart / Oranje' },
  { key: 'BLACK-YELLOW',             label: 'Zwart / Geel' },
  { key: 'BLACK-SILVER',             label: 'Zwart / Zilver' },
  { key: 'NAVY-LIGHTROYALBLUE',      label: 'Navy / Light Royal Blue' },
  { key: 'NAVY-SILVER',              label: 'Navy / Zilver' },
  { key: 'NAVY-FLUORESCENTORANGE',   label: 'Navy / Fluo Oranje' },
  { key: 'NAVY-FLUORESCENTYELLOW',   label: 'Navy / Fluo Geel' },
];
const WK3020_SWATCH: Record<string, [string, string]> = {
  'WHITE-NAVY':             ['#f5f5f5', '#292e38'],
  'OXFORDGREY-BLACK':       ['#8a8a8a', '#111'],
  'BLACK-KELLYGREEN':       ['#111', '#00694a'],
  'BLACK-RED':              ['#111', '#c32036'],
  'BLACK-ORANGE':           ['#111', '#fc6b10'],
  'BLACK-YELLOW':           ['#111', '#feba24'],
  'BLACK-SILVER':           ['#111', '#7e8080'],
  'NAVY-LIGHTROYALBLUE':    ['#292e38', '#355f97'],
  'NAVY-SILVER':            ['#292e38', '#7e8080'],
  'NAVY-FLUORESCENTORANGE': ['#292e38', '#f7572a'],
  'NAVY-FLUORESCENTYELLOW': ['#292e38', '#ccff00'],
};

// PA4050
const PA4050_COLORS = [
  { key: 'WHITE-BLACK',           label: 'Wit / Zwart',           c1: '#f5f5f5', c2: '#111' },
  { key: 'BLACK-WHITE',           label: 'Zwart / Wit',           c1: '#111',    c2: '#f5f5f5' },
  { key: 'NAVY-WHITE',            label: 'Navy / Wit',            c1: '#292e38', c2: '#f5f5f5' },
  { key: 'SPORTYROYALBLUE-WHITE', label: 'Sporty Royal Blue / Wit', c1: '#0460a0', c2: '#f5f5f5' },
  { key: 'SPORTYRED-WHITE',       label: 'Sporty Rood / Wit',     c1: '#b5122e', c2: '#f5f5f5' },
  { key: 'DARKGREEN-WHITE',       label: 'Dark Green / Wit',      c1: '#005243', c2: '#f5f5f5' },
  { key: 'SPORTYYELLOW-BLACK',    label: 'Sporty Geel / Zwart',   c1: '#f7b90d', c2: '#111' },
];

// PA1050
const PA1050_COLORS = [
  { key: 'WHITE',           label: 'Wit',              hex: '#f5f5f5' },
  { key: 'BLACK',           label: 'Zwart',             hex: '#232325' },
  { key: 'NAVY',            label: 'Navy',               hex: '#292e38' },
  { key: 'SPORTYROYALBLUE', label: 'Sporty Royal Blue', hex: '#0460a0' },
  { key: 'SPORTYRED',       label: 'Sporty Rood',       hex: '#b5122e' },
  { key: 'DARKGREEN',       label: 'Dark Green',         hex: '#005243' },
  { key: 'SPORTYYELLOW',    label: 'Sporty Geel',        hex: '#f7b90d' },
];

// IB402
const IB402_COLORS = [
  { key: 'IDEALWHITE',       label: 'Wit',          hex: '#f5f5f5' },
  { key: 'IDEALBLACK',       label: 'Zwart',         hex: '#212122' },
  { key: 'IDEALNAVY',        label: 'Navy',           hex: '#1f242e' },
  { key: 'IDEALROYALBLUE',   label: 'Royal blauw',   hex: '#1f498e' },
  { key: 'IDEALRED',         label: 'Rood',           hex: '#ba092b' },
  { key: 'IDEALORANGE',      label: 'Oranje',         hex: '#f25d0b' },
  { key: 'IDEALFORESTGREEN', label: 'Forest Green',  hex: '#293e30' },
  { key: 'IDEALDARKGREY',    label: 'Donker Grijs',  hex: '#44444a' },
  { key: 'IDEALOXFORDGREY',  label: 'Oxford Grijs',  hex: '#6b6b6b' },
  { key: 'IDEALASHHEATHER',  label: 'Ash Heather',   hex: '#b8b2ab' },
];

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
        <button key={o.key} onClick={() => setView(o.key)} style={{
          padding: '.35rem .85rem', fontSize: '.78rem', cursor: 'pointer',
          border: '1px solid rgba(0,0,0,.15)', borderRadius: '3px',
          fontWeight: view === o.key ? 700 : 400,
          background: view === o.key ? 'var(--text)' : 'transparent',
          color: view === o.key ? '#fff' : 'var(--text-muted)',
        }}>{o.label}</button>
      ))}
    </div>
  );
}

function Specs({ rows }: { rows: [string, string][] }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '.4rem', marginBottom: '1.5rem' }}>
      {rows.map(([label, value]) => (
        <div key={label} style={{ display: 'flex', gap: '.75rem', fontSize: '.83rem' }}>
          <span style={{ color: 'var(--text-muted)', minWidth: '110px', flexShrink: 0 }}>{label}</span>
          <span style={{ color: 'var(--text)', fontWeight: 500 }}>{value}</span>
        </div>
      ))}
    </div>
  );
}

function SizeChips({ sizes }: { sizes: string[] }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.3rem', marginBottom: '1.5rem' }}>
      {sizes.map(s => <span key={s} style={{ padding: '.2rem .5rem', border: '1px solid rgba(0,0,0,.12)', borderRadius: '3px', fontSize: '.78rem', color: 'var(--text-muted)' }}>{s}</span>)}
    </div>
  );
}

function OfferteBlok() {
  return (
    <div style={{ padding: '1.25rem', background: 'var(--bg)', border: '1px solid rgba(0,0,0,.07)', borderLeft: '4px solid var(--gold)', fontSize: '.85rem', lineHeight: 1.7, color: 'var(--text-muted)' }}>
      <strong style={{ color: 'var(--text)' }}>Jouw druk erop?</strong><br />
      Stuur ons je logo of ontwerp — wij persen het er kleurecht op. Scherpe prijs vanaf 10 stuks.
    </div>
  );
}

export default function ClubsPage() {
  const [wk302Color,  setWk302Color]  = useState('WHITE');
  const [wk302View,   setWk302View]   = useState('front');
  const [wk3020Color, setWk3020Color] = useState('WHITE-NAVY');
  const [wk3020View,  setWk3020View]  = useState('front');
  const [pa4050Color, setPa4050Color] = useState('NAVY-WHITE');
  const [pa4050View,  setPa4050View]  = useState('front');
  const [pa1050Color, setPa1050Color] = useState('NAVY');
  const [pa1050View,  setPa1050View]  = useState('front');
  const [ib402Color,  setIb402Color]  = useState('IDEALNAVY');
  const [ib402View,   setIb402View]   = useState('front');

  const wk302Src  = `/images/wk302/PS_WK302${wk302View === 'back' ? '-B' : ''}_${wk302Color}.png`;
  const wk3020Src = `/images/wk3020/HD_PS_WK3020${wk3020View === 'back' ? '-B' : wk3020View === 'slim' ? '-S' : ''}_${wk3020Color}.jpg`;
  const pa4050Src = `/images/pa4050/PS_PA4050${pa4050View === 'back' ? '-B' : ''}_${pa4050Color}.png`;
  const pa1050Src = `/images/pa1050/PS_PA1050${pa1050View === 'back' ? '-B' : ''}_${pa1050Color}.png`;
  const ib402Src  = `/images/ib402/PS_IB402${ib402View === 'back' ? '-B' : ''}_${ib402Color}.png`;

  return (
    <>
      {/* HERO */}
      <section style={{ paddingTop: '8rem', paddingBottom: '5rem', background: 'var(--bg)' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 var(--pad)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
          <div>
            <p className="section-label">Op maat voor jouw groep</p>
            <h1 className="page-hero-title" style={{ marginBottom: '1.25rem' }}>
              Teamkledij<br />voor clubs &amp;<br />verenigingen.
            </h1>
            <p style={{ lineHeight: 1.8, color: 'var(--text-muted)', fontSize: '1rem', marginBottom: '2rem', maxWidth: '440px' }}>
              Sportclub, fanclub, bedrijfsuitje — wij drukken jullie logo op kwaliteitsvolle kledij.
              Scherpe groepsprijs <strong>vanaf 10 stuks</strong>. Levertijd 7–14 werkdagen.
            </p>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Link href="/contact" className="btn btn-dark">Vraag een offerte</Link>
              <a href="tel:+32468574374" className="btn btn-ghost">0468 57 43 74</a>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.5rem', marginTop: '3rem', paddingTop: '2.5rem', borderTop: '1px solid rgba(0,0,0,.1)' }}>
              {[['10+', 'stuks minimum'], ['7–14', 'werkdagen'], ['BE & NL', 'levering']].map(([n, l]) => (
                <div key={n}>
                  <span style={{ display: 'block', fontWeight: 800, fontSize: '1.3rem', letterSpacing: '-0.02em' }}>{n}</span>
                  <span style={{ fontSize: '.75rem', color: 'var(--text-muted)', letterSpacing: '.06em', textTransform: 'uppercase' }}>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div style={{ aspectRatio: '3/4', background: 'var(--bg-sand)', backgroundImage: `url('/images/ib402/PS_IB402_IDEALBLACK.png')`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
            <div style={{ aspectRatio: '3/4', background: 'var(--bg-sand)', backgroundImage: `url('/images/wk302/PS_WK302_NAVY.png')`, backgroundSize: 'cover', backgroundPosition: 'center', marginTop: '2rem' }} />
          </div>
        </div>
      </section>

      {/* WK302 */}
      <section style={{ background: 'var(--bg-sand)', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="section-label">T-shirt · effen · ecologisch</p>
          <h2 style={{ fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.02em", margin: "0" }}>WK302</h2>
          <div className="divider" />
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem', marginBottom: '3rem', maxWidth: '580px', lineHeight: 1.75 }}>
            Ecologisch heren T-shirt met ronde hals. Gemaakt van biologisch katoen en gerecycled polyester. Zachte enzymbehandeling voor een perfect bedrukkingsvlak en duurzame versterkte schoudernaad.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
            <div>
              <PhotoViewer src={wk302Src} alt={`WK302 ${wk302Color}`} />
              <ViewToggle view={wk302View} setView={setWk302View} options={[{ key: 'front', label: 'Voorzijde' }, { key: 'back', label: 'Achterzijde' }]} />
            </div>
            <div>
              <Specs rows={[
                ['Materiaal', '60% biologisch katoen / 40% gerecycled polyester'],
                ['Gewicht', '160 g/m²'],
                ['Snit', 'Rechte snit, ronde hals met 1×1 ribboord'],
                ['Details', 'Tear-away merklabel, nektape in contrasterend oranje'],
                ['Wassen', 'Op 60°C'],
                ['Certificaten', 'OEKO-TEX, OCS, Recycled Polyester'],
              ]} />
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '.5rem' }}>Maten</h3>
              <SizeChips sizes={['XS','S','M','L','XL','XXL','3XL','4XL','5XL','6XL','7XL','8XL']} />
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '.75rem' }}>Kleuren</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', marginBottom: '.75rem' }}>
                {WK302_COLORS.map(c => (
                  <button key={c.key} title={c.label} onClick={() => setWk302Color(c.key)} style={{
                    width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', padding: 0, outline: 'none',
                    background: c.hex,
                    border: wk302Color === c.key ? '3px solid var(--gold)' : '2px solid rgba(0,0,0,.18)',
                  }} />
                ))}
              </div>
              <p style={{ fontSize: '.83rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Geselecteerd: <strong style={{ color: 'var(--text)' }}>{WK302_COLORS.find(c => c.key === wk302Color)?.label}</strong>
              </p>
              <OfferteBlok />
            </div>
          </div>
        </div>
      </section>

      {/* WK3020 */}
      <section style={{ background: 'var(--bg)', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="section-label">T-shirt · tweekleurig · professioneel</p>
          <h2 style={{ fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.02em", margin: "0" }}>WK3020</h2>
          <div className="divider" />
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem', marginBottom: '3rem', maxWidth: '580px', lineHeight: 1.75 }}>
            T-shirt Day To Day met contrasterende biesjes aan schouders en mouwuiteinden. Stevig en wasbaar op 60°C. Anti-pluisbehandeling voor een langdurig verzorgde look. Deel van de professionele Day To Day werkcollectie.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
            <div>
              <PhotoViewer src={wk3020Src} alt={`WK3020 ${wk3020Color}`} />
              <ViewToggle view={wk3020View} setView={setWk3020View} options={[{ key: 'front', label: 'Voorzijde' }, { key: 'slim', label: 'Slim fit' }, { key: 'back', label: 'Achterzijde' }]} />
            </div>
            <div>
              <Specs rows={[
                ['Materiaal', '65% polyester / 35% katoen'],
                ['Gewicht', '190 g/m²'],
                ['Snit', 'Ronde hals met elasthan, contrasterende biesjes'],
                ['Details', 'Anti-pluisbehandeling, dubbel stiksel onderaan'],
                ['Wassen', 'Op 60°C'],
                ['Certificaten', 'OEKO-TEX Standard 100'],
              ]} />
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '.5rem' }}>Maten</h3>
              <SizeChips sizes={['S','M','L','XL','XXL','3XL','4XL','5XL']} />
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '.75rem' }}>Kleurcombo&apos;s</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', marginBottom: '.75rem' }}>
                {WK3020_COLORS.map(c => {
                  const [c1, c2] = WK3020_SWATCH[c.key] ?? ['#999', '#333'];
                  return (
                    <button key={c.key} title={c.label} onClick={() => setWk3020Color(c.key)} style={{
                      width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', padding: 0, outline: 'none',
                      background: `linear-gradient(135deg, ${c1} 50%, ${c2} 50%)`,
                      border: wk3020Color === c.key ? '3px solid var(--gold)' : '2px solid rgba(0,0,0,.12)',
                    }} />
                  );
                })}
              </div>
              <p style={{ fontSize: '.83rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Geselecteerd: <strong style={{ color: 'var(--text)' }}>{WK3020_COLORS.find(c => c.key === wk3020Color)?.label}</strong>
              </p>
              <OfferteBlok />
            </div>
          </div>
        </div>
      </section>

      {/* PA4050 */}
      <section style={{ background: 'var(--bg-sand)', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="section-label">Basketbalshirt · heren</p>
          <h2 style={{ fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.02em", margin: "0" }}>PA4050</h2>
          <div className="divider" />
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem', marginBottom: '3rem', maxWidth: '580px', lineHeight: 1.75 }}>
            Professioneel basketbalshirt in ademende birdseye-polyester met microventilatie. V-hals met contrasterende biezen, antistatische behandeling en BIONIC-FINISH moisture management voor optimaal comfort tijdens het spel.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
            <div>
              <PhotoViewer src={pa4050Src} alt={`PA4050 ${pa4050Color}`} />
              <ViewToggle view={pa4050View} setView={setPa4050View} options={[{ key: 'front', label: 'Voorzijde' }, { key: 'back', label: 'Achterzijde' }]} />
            </div>
            <div>
              <Specs rows={[
                ['Materiaal', '100% birdseye-polyester'],
                ['Gewicht', '180 g/m²'],
                ['Snit', 'V-hals, contrasterende biezen aan hals en armsgaten'],
                ['Details', 'Sneldrogend, antistatisch, BIONIC-FINISH moisture management'],
                ['Wassen', 'Op 40°C'],
                ['Certificaten', 'OEKO-TEX Standard 100'],
              ]} />
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '.5rem' }}>Maten</h3>
              <SizeChips sizes={['S','M','L','XL','XXL','3XL','4XL']} />
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '.75rem' }}>Kleurcombo&apos;s</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', marginBottom: '.75rem' }}>
                {PA4050_COLORS.map(c => (
                  <button key={c.key} title={c.label} onClick={() => setPa4050Color(c.key)} style={{
                    width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', padding: 0, outline: 'none',
                    background: `linear-gradient(135deg, ${c.c1} 50%, ${c.c2} 50%)`,
                    border: pa4050Color === c.key ? '3px solid var(--gold)' : '2px solid rgba(0,0,0,.12)',
                  }} />
                ))}
              </div>
              <p style={{ fontSize: '.83rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Geselecteerd: <strong style={{ color: 'var(--text)' }}>{PA4050_COLORS.find(c => c.key === pa4050Color)?.label}</strong>
              </p>
              <OfferteBlok />
            </div>
          </div>
        </div>
      </section>

      {/* PA1050 */}
      <section style={{ background: 'var(--bg)', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="section-label">Basketshort · heren · matching set met PA4050</p>
          <h2 style={{ fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.02em", margin: "0" }}>PA1050</h2>
          <div className="divider" />
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem', marginBottom: '3rem', maxWidth: '580px', lineHeight: 1.75 }}>
            Professioneel basketshort in dezelfde ademende birdseye-polyester als de PA4050. Elastische tailleband met aanrijgkoordjes, zijsplitten voor extra bewegingsvrijheid en BIONIC-FINISH moisture management. Perfect als matchend tenue met het PA4050 shirt.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
            <div>
              <PhotoViewer src={pa1050Src} alt={`PA1050 ${pa1050Color}`} />
              <ViewToggle view={pa1050View} setView={setPa1050View} options={[{ key: 'front', label: 'Voorzijde' }, { key: 'back', label: 'Achterzijde' }]} />
              {/* Combo foto */}
              <div style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '.5rem' }}>
                {['PA4050-PA1050-10_2025','PA4050-PA1050-11_2025','PA4050-PA1050-16_2025'].map(f => (
                  <div key={f} style={{ background: '#f0f0f0', borderRadius: '3px', overflow: 'hidden', aspectRatio: '3/4' }}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/images/pa1050/${f}.jpg`} alt="PA4050 + PA1050 combo" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                ))}
              </div>
              <p style={{ fontSize: '.75rem', color: 'var(--text-muted)', marginTop: '.4rem' }}>Shirt (PA4050) + short (PA1050) als matchend tenue</p>
            </div>
            <div>
              <Specs rows={[
                ['Materiaal', '100% birdseye-polyester'],
                ['Gewicht', '180 g/m²'],
                ['Snit', 'Elastische tailleband, 2 open zijsplitten'],
                ['Details', 'Sneldrogend, antistatisch, BIONIC-FINISH moisture management'],
                ['Wassen', 'Op 40°C'],
                ['Certificaten', 'OEKO-TEX Standard 100'],
              ]} />
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '.5rem' }}>Maten</h3>
              <SizeChips sizes={['S','M','L','XL','XXL','3XL','4XL']} />
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '.75rem' }}>Kleuren</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', marginBottom: '.75rem' }}>
                {PA1050_COLORS.map(c => (
                  <button key={c.key} title={c.label} onClick={() => setPa1050Color(c.key)} style={{
                    width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', padding: 0, outline: 'none',
                    background: c.hex,
                    border: pa1050Color === c.key ? '3px solid var(--gold)' : '2px solid rgba(0,0,0,.18)',
                  }} />
                ))}
              </div>
              <p style={{ fontSize: '.83rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Geselecteerd: <strong style={{ color: 'var(--text)' }}>{PA1050_COLORS.find(c => c.key === pa1050Color)?.label}</strong>
              </p>
              <OfferteBlok />
            </div>
          </div>
        </div>
      </section>

      {/* IB402 */}
      <section style={{ background: 'var(--bg-sand)', padding: '5rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="section-label">Hoodie · uniseks</p>
          <h2 style={{ fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.02em", margin: "0" }}>IB402</h2>
          <div className="divider" />
          <p style={{ color: 'var(--text-muted)', marginTop: '1rem', marginBottom: '3rem', maxWidth: '580px', lineHeight: 1.75 }}>
            Uniseks sweater met capuchon in geborsteld fleece-molton. Kangoeroezak, gevoerde capuchon in jersey met toon-op-toon aantrekkoorden. Strakke look dankzij ingezette mouwen en 1×1 ribboord.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
            <div>
              <PhotoViewer src={ib402Src} alt={`IB402 ${ib402Color}`} />
              <ViewToggle view={ib402View} setView={setIb402View} options={[{ key: 'front', label: 'Voorzijde' }, { key: 'back', label: 'Achterzijde' }]} />
            </div>
            <div>
              <Specs rows={[
                ['Materiaal', '50% katoen / 50% polyester'],
                ['Gewicht', '260 g/m²'],
                ['Snit', 'Rechte snit, tubulair geweven, ingezette mouwen'],
                ['Details', 'Kangoeroezak, gevoerde capuchon, afneembaar merklabel'],
                ['Certificaten', 'OEKO-TEX Standard 100'],
              ]} />
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '.5rem' }}>Maten</h3>
              <SizeChips sizes={['XS','S','M','L','XL','XXL','3XL','4XL']} />
              <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '.75rem' }}>Kleuren</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', marginBottom: '.75rem' }}>
                {IB402_COLORS.map(c => (
                  <button key={c.key} title={c.label} onClick={() => setIb402Color(c.key)} style={{
                    width: '32px', height: '32px', borderRadius: '50%', cursor: 'pointer', padding: 0, outline: 'none',
                    background: c.hex,
                    border: ib402Color === c.key ? '3px solid var(--gold)' : '2px solid rgba(0,0,0,.18)',
                  }} />
                ))}
              </div>
              <p style={{ fontSize: '.83rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
                Geselecteerd: <strong style={{ color: 'var(--text)' }}>{IB402_COLORS.find(c => c.key === ib402Color)?.label}</strong>
              </p>
              <OfferteBlok />
            </div>
          </div>
        </div>
      </section>

      {/* OTHER PRODUCTS */}
      <section style={{ background: 'var(--bg-sand)', padding: '3rem 2rem' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <div style={{ padding: '2rem 2.5rem', background: 'var(--bg)', border: '1px solid rgba(0,0,0,.07)', borderLeft: '4px solid var(--gold)' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text)', marginBottom: '.75rem' }}>Andere producten ook mogelijk</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.75, fontSize: '.9rem', marginBottom: '1rem' }}>
              Naast T-shirts en hoodies kunnen we ook andere kledingstukken en accessoires bedrukken:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem' }}>
              {['Werkbroeken', 'Shorten', 'Poloshirts', 'Sweaters', 'Softshells', 'Fleeces', 'Vesten', 'Zakjes / tassen', 'Schorten', 'Caps', 'Mutsen', 'Sokken'].map(item => (
                <span key={item} style={{ padding: '.35rem .85rem', border: '1px solid rgba(201,75,45,.25)', color: 'var(--gold)', borderRadius: '3px', fontSize: '.8rem', fontWeight: 500 }}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: '5rem 2rem', background: 'var(--bg)' }}>
        <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
          <p className="section-label">Hoe werkt het?</p>
          <h2 style={{ fontSize: "1.75rem", fontWeight: 800, letterSpacing: "-0.02em", margin: "0" }}>Zo eenvoudig</h2>
          <div className="divider" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', marginTop: '2.5rem' }}>
            {[
              { n: '01', title: 'Neem contact op',  text: 'Mail of bel ons met je idee, het aantal stuks en het gewenste model.' },
              { n: '02', title: 'Ontwerp & offerte', text: 'Wij maken een vrijblijvende offerte en kunnen je helpen met het ontwerp als je dat wenst.' },
              { n: '03', title: 'Goedkeuring',       text: 'Je krijgt een digitaal voorbeeld ter goedkeuring voor we in productie gaan.' },
              { n: '04', title: 'Levering',          text: 'Jouw kledij wordt afgeleverd of kan worden afgehaald. Levertijd: 7–14 werkdagen.' },
            ].map(step => (
              <div key={step.n} style={{ padding: '1.75rem', background: 'var(--bg-sand)', border: '1px solid rgba(0,0,0,.07)' }}>
                <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--gold)', opacity: .4, lineHeight: 1, marginBottom: '1rem' }}>{step.n}</div>
                <h3 style={{ fontSize: '.95rem', fontWeight: 700, color: 'var(--text)', marginBottom: '.5rem' }}>{step.title}</h3>
                <p style={{ fontSize: '.85rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--gold)', padding: '4rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.6rem', fontWeight: 700, color: '#fff', marginBottom: '1rem' }}>Klaar om te starten?</h2>
        <p style={{ color: 'rgba(255,255,255,.8)', marginBottom: '2rem', fontSize: '1rem' }}>
          Stuur ons een berichtje of bel gerust — we helpen je graag verder.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/contact" style={{ background: '#fff', color: 'var(--gold)', padding: '.85rem 2rem', fontWeight: 700, fontSize: '.9rem', textDecoration: 'none', letterSpacing: '.04em' }}>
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
