import Link from 'next/link';

export default function Footer() {
  return (
    <footer>
      <span className="footer-logo">Treasureshirt</span>
      <p className="footer-copy">© 2025 Treasureshirt. Alle rechten voorbehouden.</p>
      <div className="footer-socials">
        <a href="https://www.instagram.com/treasure.shirt" target="_blank" rel="noopener">Instagram</a>
        <a href="https://www.tiktok.com/@treasureshirt" target="_blank" rel="noopener">TikTok</a>
      </div>
      <div className="footer-links" style={{ width: '100%', display: 'flex', gap: '1.5rem', justifyContent: 'center', marginTop: '.75rem' }}>
        <Link href="/privacy">Privacybeleid</Link>
        <Link href="/voorwaarden">Algemene Voorwaarden</Link>
        <Link href="/retour">Retourbeleid</Link>
      </div>
    </footer>
  );
}
