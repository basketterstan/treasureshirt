import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="footer-top">
        <span className="footer-logo">treasure<strong>shirt</strong> · Landen, België</span>
        <span className="footer-contact">
          <a href="mailto:contact@treasureshirt.com">contact@treasureshirt.com</a>
          {' · '}
          <a href="tel:+32468574374">0468 57 43 74</a>
        </span>
      </div>
      <div className="footer-bottom">
        <p className="footer-copy">© 2024 Treasureshirt. Alle rechten voorbehouden. · BTW BE1042528383</p>
        <div className="footer-links">
          <Link href="/privacy">Privacybeleid</Link>
          <Link href="/voorwaarden">Voorwaarden</Link>
          <Link href="/retour">Retour</Link>
          <a href="https://www.instagram.com/treasure.shirt" target="_blank" rel="noopener">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
