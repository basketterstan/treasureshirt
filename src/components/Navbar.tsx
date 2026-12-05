'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';

export default function Navbar() {
  const { count, open } = useCart();
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => { setMenuOpen(false); }, [pathname]);

  return (
    <nav>
      <Link href="/" className="nav-logo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/logo.png" alt="Treasureshirt" style={{ height: '44px', width: 'auto', display: 'block' }} />
      </Link>

      <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
        <li><Link href="/shop">Shop</Link></li>
        <li><Link href="/shop?cat=T-Shirts">T-shirts</Link></li>
        <li><Link href="/shop?cat=Hoodies">Hoodies</Link></li>
        <li><Link href="/shop?cat=Accessoires">Accessoires</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Link
          href="/account"
          style={{ fontSize: '.82rem', fontWeight: 500, color: 'var(--muted)', textDecoration: 'none', transition: 'color .2s' }}
        >
          {user ? (user.displayName?.split(' ')[0] || 'Account') : 'Account'}
        </Link>

        <button className="nav-cart" onClick={open}>
          🛍 <span className={`cart-badge${count > 0 ? ' visible' : ''}`}>{count}</span>
        </button>

        <button
          className="nav-toggle"
          aria-label="Menu openen"
          onClick={() => setMenuOpen(v => !v)}
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}
