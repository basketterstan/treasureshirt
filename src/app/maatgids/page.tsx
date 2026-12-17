export default function MaatgidsPage() {
  const tshirtMaten = [
    { maat: 'XS', borst: '86–91', lengte: '68' },
    { maat: 'S',  borst: '92–97', lengte: '71' },
    { maat: 'M',  borst: '98–103', lengte: '73' },
    { maat: 'L',  borst: '104–109', lengte: '76' },
    { maat: 'XL', borst: '110–115', lengte: '78' },
    { maat: 'XXL', borst: '116–121', lengte: '80' },
  ];

  const hoodieMaten = [
    { maat: 'XS', borst: '88–93', lengte: '65' },
    { maat: 'S',  borst: '94–99', lengte: '68' },
    { maat: 'M',  borst: '100–105', lengte: '71' },
    { maat: 'L',  borst: '106–111', lengte: '73' },
    { maat: 'XL', borst: '112–117', lengte: '76' },
    { maat: 'XXL', borst: '118–124', lengte: '78' },
  ];

  const th: React.CSSProperties = {
    textAlign: 'left', padding: '.6rem 1rem', fontSize: '.72rem',
    letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--text-muted)',
    borderBottom: '1px solid rgba(0,0,0,.12)',
  };
  const td: React.CSSProperties = {
    padding: '.75rem 1rem', fontSize: '.9rem', borderBottom: '1px solid rgba(0,0,0,.07)',
  };

  return (
    <section style={{ paddingTop: '8rem', paddingBottom: '6rem', paddingLeft: 'var(--pad)', paddingRight: 'var(--pad)', maxWidth: '860px', margin: '0 auto', minHeight: '100vh' }}>
      <span className="section-label">Hulp</span>
      <h1 className="page-hero-title" style={{ marginBottom: '1rem' }}>Maatgids</h1>
      <p style={{ color: 'var(--text-muted)', fontSize: '.95rem', lineHeight: '1.75', maxWidth: '560px', marginBottom: '3rem' }}>
        Alle maten zijn in centimeter (cm). Meet bij voorkeur over je bovenkleding en kies een maat groter bij twijfel.
        Heb je een specifieke vraag? Stuur ons een berichtje.
      </p>

      <h2 style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: '1rem' }}>T-shirts (WK302 · 180g)</h2>
      <div style={{ overflowX: 'auto', marginBottom: '3rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white' }}>
          <thead>
            <tr>
              <th style={th}>Maat</th>
              <th style={th}>Borstomtrek (cm)</th>
              <th style={th}>Lengte (cm)</th>
            </tr>
          </thead>
          <tbody>
            {tshirtMaten.map(r => (
              <tr key={r.maat}>
                <td style={{ ...td, fontWeight: 600 }}>{r.maat}</td>
                <td style={td}>{r.borst}</td>
                <td style={td}>{r.lengte}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 style={{ fontSize: '1rem', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', marginBottom: '1rem' }}>Hoodies & Sweaters (IB402 · 280g)</h2>
      <div style={{ overflowX: 'auto', marginBottom: '3rem' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', background: 'white' }}>
          <thead>
            <tr>
              <th style={th}>Maat</th>
              <th style={th}>Borstomtrek (cm)</th>
              <th style={th}>Lengte (cm)</th>
            </tr>
          </thead>
          <tbody>
            {hoodieMaten.map(r => (
              <tr key={r.maat}>
                <td style={{ ...td, fontWeight: 600 }}>{r.maat}</td>
                <td style={td}>{r.borst}</td>
                <td style={td}>{r.lengte}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ background: 'rgba(201,169,97,.08)', border: '1px solid rgba(201,169,97,.25)', padding: '1.25rem 1.5rem' }}>
        <p style={{ fontSize: '.88rem', lineHeight: '1.7', color: 'var(--text-muted)' }}>
          <strong style={{ color: 'var(--text)', display: 'block', marginBottom: '.3rem' }}>Hoe meten?</strong>
          Meet de borstomtrek op het breedste punt, horizontaal onder de oksels.
          De lengte meten we van de schoudernaad tot de onderkant van het kledingstuk.
        </p>
      </div>
    </section>
  );
}
