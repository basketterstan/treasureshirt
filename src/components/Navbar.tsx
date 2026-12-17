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
      <div className="nav-inner">
        <Link href="/" className="nav-logo" aria-label="Treasureshirt">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-treasureshirt.jpg"
            alt="Treasureshirt"
            height={36}
            style={{ height: '36px', width: 'auto', display: 'block' }}
          />
        </Link>

        <ul className={`nav-links${menuOpen ? ' open' : ''}`}>
          <li><Link href="/shop">Shop</Link></li>
          <li><Link href="/shop?cat=drops">Drops</Link></li>
          <li><Link href="/shop?cat=The+Original">The Original</Link></li>
          <li><Link href="/clubs">Clubs</Link></li>
          <li><Link href="/contact">Contact</Link></li>
        </ul>

        <div className="nav-actions">
          <Link href="/account" className="nav-account" aria-label="Account">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
            </svg>
            <span className="nav-account-name">
              {user ? (user.displayName?.split(' ')[0] || 'Account') : 'Account'}
            </span>
          </Link>

          <button className="nav-cart" onClick={open} aria-label="Winkelwagen">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 01-8 0" />
            </svg>
            {count > 0 && <span className="cart-badge visible">{count}</span>}
          </button>

          <button
            className="nav-toggle"
            aria-label="Menu openen"
            onClick={() => setMenuOpen(v => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}
