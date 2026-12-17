import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-treasureshirt.png"
              alt="Treasureshirt"
              height={32}
              style={{ height: '32px', width: 'auto', display: 'block', marginBottom: '1rem', filter: 'invert(1)' }}
            />
            <p className="footer-tagline">Handgeperst in Landen, België.<br />Maandelijkse drops. Altijd eerlijk gemaakt.</p>
            <a
              href="https://www.instagram.com/treasure.shirt"
              target="_blank"
              rel="noopener"
              className="footer-insta"
            >
              @treasure.shirt
            </a>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">Shop</span>
            <ul>
              <li><Link href="/shop">Alle producten</Link></li>
              <li><Link href="/shop?cat=drops">Drops</Link></li>
              <li><Link href="/shop?cat=The+Original">The Original</Link></li>
              <li><Link href="/shop?cat=T-Shirts">T-shirts</Link></li>
              <li><Link href="/shop?cat=Hoodies">Hoodies</Link></li>
              <li><Link href="/shop?cat=Accessoires">Accessoires</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">Hulp</span>
            <ul>
              <li><Link href="/faq">Veelgestelde vragen</Link></li>
              <li><Link href="/retour">Retour & ruil</Link></li>
              <li><Link href="/verzending">Verzending</Link></li>
              <li><Link href="/maatgids">Maatgids</Link></li>
              <li><Link href="/voorwaarden">Voorwaarden</Link></li>
              <li><Link href="/privacy">Privacybeleid</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <span className="footer-col-title">Contact</span>
            <ul>
              <li><a href="mailto:contact@treasureshirt.com">contact@treasureshirt.com</a></li>
              <li><a href="tel:+32468574374">0468 57 43 74</a></li>
              <li><Link href="/clubs">Clubs & verenigingen</Link></li>
              <li><Link href="/contact">Stuur een bericht</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">© 2026 Treasureshirt · BTW BE1042528383 · Landen, België</p>
          <div className="footer-bottom-links">
            <Link href="/privacy">Privacy</Link>
            <Link href="/voorwaarden">Voorwaarden</Link>
            <Link href="/retour">Retour</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
