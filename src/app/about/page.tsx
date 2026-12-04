export default function AboutPage() {
  return (
    <>
      <div className="page-hero">
        <p className="section-label">Ons Verhaal</p>
        <h1 className="section-title">Over <em>Ons</em></h1>
        <div className="divider" style={{ margin: '2rem auto' }} />
      </div>

      <section className="about">
        <div className="about-grid">
          <div className="about-visual">👕</div>
          <div className="about-text">
            <p className="section-label">De Visie</p>
            <h2 className="section-title">Tijdloze <em>Elegantie</em></h2>
            <div className="divider" />
            <p>Treasureshirt werd geboren uit een diepgewortelde passie voor tijdloze elegantie en uitzonderlijke kwaliteit. We geloven dat mode meer is dan kleding — het is een uitdrukking van wie je bent.</p>
            <p>Elk stuk dat we creëren is een verklaring van verfijnde smaak, gemaakt met de grootste zorg voor detail en de hoogste kwaliteitsnormen.</p>
            <div className="about-stats">
              <div><div className="stat-number">2+</div><div className="stat-label">Jaar Ervaring</div></div>
              <div><div className="stat-number">500+</div><div className="stat-label">Tevreden Klanten</div></div>
              <div><div className="stat-number">100%</div><div className="stat-label">Premium Kwaliteit</div></div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <p className="section-label">Onze Waarden</p>
        <h2 className="section-title">Waar We Voor <em>Staan</em></h2>
        <div className="divider" />
        <div className="features-grid">
          {[
            { icon: '✦', title: 'Kwaliteit', desc: 'Uitsluitend de fijnste materialen en ambachtelijk vakmanschap.' },
            { icon: '◈', title: 'Authenticiteit', desc: 'Elk stuk vertelt een uniek verhaal van stijl en toewijding.' },
            { icon: '◇', title: 'Exclusiviteit', desc: 'Beperkte oplages voor een stuk dat altijd bijzonder blijft.' },
            { icon: '◉', title: 'Duurzaamheid', desc: 'Mode die de tand des tijds doorstaat — in stijl en kwaliteit.' },
          ].map(v => (
            <div className="feature-item" key={v.title}>
              <div className="feature-icon">{v.icon}</div>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
