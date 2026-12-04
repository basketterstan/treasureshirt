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

  // Sluit menu automatisch bij elke navigatie
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <nav>
      <Link href="/" className="nav-logo">Treasureshirt</Link>

      <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
        <li><Link href="/">Home</Link></li>
        <li><Link href="/shop">Collectie</Link></li>
        <li><Link href="/about">Over Ons</Link></li>
        <li><Link href="/contact">Contact</Link></li>
      </ul>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Link
          href="/account"
          style={{ fontSize: '.68rem', letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--gray)', textDecoration: 'none', transition: 'color .2s' }}
        >
          {user ? (user.displayName?.split(' ')[0] || 'Account') : 'Account'}
        </Link>

        <button className="nav-cart" onClick={open}>
          Winkelwagen{' '}
          <span className={`cart-badge${count > 0 ? ' visible' : ''}`}>{count}</span>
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
