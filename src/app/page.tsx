'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import ProductModal, { Product } from '@/components/ProductModal';

const CARD_COLORS = ['dark-card', 'red-card', 'beige-card', 'white-card'];

export default function HomePage() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);

  useEffect(() => {
    const q = query(collection(db, 'products'), orderBy('createdAt', 'asc'), limit(4));
    return onSnapshot(q, snap => {
      setFeatured(snap.docs.map(d => ({ id: d.id, ...d.data() } as Product)));
    });
  }, []);

  return (
    <>
      {/* HERO */}
      <div style={{ background: 'var(--bg)', padding: '0 5%' }}>
        <div className="home-hero">
          {/* Left */}
          <div>
            <span className="hero-badge">Kerstcollectie 2024</span>
            <h1>
              Goed gemaakt.<br />
              Lokaal gedrukt.<br />
              <span className="accent">Klaar om te dragen.</span>
            </h1>
            <p className="hero-desc">
              T-shirts, hoodies en accessoires met onze eigen prints,
              met de hand geperst in Landen. Kies je favoriet, wij doen de rest.
            </p>
            <div className="hero-cta">
              <Link href="/shop" className="btn btn-filled">Shop de collectie</Link>
              <a href="#bestsellers" className="btn-text">Bestsellers</a>
            </div>
            <div className="hero-trust">
              <span className="trust-item">🚚 Levering BE + NL</span>
              <span className="trust-item">🎨 Gedrukt in Landen</span>
              <span className="trust-item">↩️ 14 dagen retour</span>
            </div>
          </div>

          {/* Right: product preview grid */}
          <div className="hero-grid">
            {[0, 1, 2, 3].map(i => {
              const p = featured[i];
              const colorClass = CARD_COLORS[i];
              return (
                <div
                  key={i}
                  className={`hero-card ${colorClass}`}
                  onClick={() => p && setModalProduct(p)}
                  style={p?.imageUrl ? { backgroundImage: `url('${p.imageUrl}')`, backgroundSize: 'cover', backgroundPosition: 'center', fontSize: 0 } : undefined}
                >
                  {(!p?.imageUrl) && (p?.emoji || ['👕', '🧥', '🛍️', '🧶'][i])}
                  {i === 0 && <span className="hero-card-badge">Bestseller</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* BESTSELLERS */}
      <section id="bestsellers" style={{ background: 'var(--white)' }}>
        <div className="bestsellers-header">
          <h2 className="section-title">Bestsellers</h2>
          <Link href="/shop" className="bestsellers-link">Bekijk alles</Link>
        </div>
        <div className="products-grid">
          {featured.slice(0, 3).map((p, i) => (
            <div
              key={p.id}
              className="product-card"
              onClick={() => setModalProduct(p)}
            >
              <div
                className={`product-image ${CARD_COLORS[i]}`}
                style={p.imageUrl ? { backgroundImage: `url('${p.imageUrl}')`, backgroundSize: 'cover', backgroundPosition: 'center', fontSize: 0 } : undefined}
              >
                {!p.imageUrl && (p.emoji || '👕')}
                {p.badge && <span className="product-badge">{p.badge}</span>}
                <div className="product-img-overlay">Bekijk Product</div>
              </div>
              <div className="product-info">
                <h3 className="product-name">{p.name}</h3>
                <p className="product-desc">{p.description}</p>
                <div className="product-footer">
                  <p className="product-price">€ {p.price}</p>
                  <button
                    className="btn-add-cart"
                    onClick={e => { e.stopPropagation(); setModalProduct(p); }}
                  >
                    Voeg toe →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA CARDS */}
      <section style={{ background: 'var(--bg)', paddingTop: '1rem' }}>
        <div className="cta-grid">
          <div className="cta-card dark">
            <div className="cta-card-icon">🎽</div>
            <h3>Clubs en verenigingen</h3>
            <p>Teamkledij voor je sportclub, vriendenkring of event. Scherpe groepsprijs vanaf 10 stuks.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', margin: '0.75rem 0', fontSize: '0.82rem' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                <span style={{ fontWeight: 700, color: '#fff' }}>T-shirt</span>
                <span style={{ opacity: 0.6, fontSize: '0.75rem' }}>WK302 / WK3020</span>
                <span style={{ opacity: 0.7 }}>· 180g · XS–4XL + kids</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                <span style={{ fontWeight: 700, color: '#fff' }}>Hoodie</span>
                <span style={{ opacity: 0.6, fontSize: '0.75rem' }}>IB402</span>
                <span style={{ opacity: 0.7 }}>· 280g · XS–4XL + kids</span>
              </div>
              <div style={{ opacity: 0.6, marginTop: '0.15rem' }}>
                Ook: werkbroeken, shorten, poloshirts, zakjes, caps…
              </div>
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <Link href="/contact">Vraag een offerte</Link>
              <Link href="/clubs" style={{ fontSize: '0.8rem', opacity: 0.65, textDecoration: 'underline' }}>Meer info</Link>
            </div>
          </div>
          <div className="cta-card red">
            <div className="cta-card-icon">🎁</div>
            <h3>Kerstcadeau nodig?</h3>
            <p>Kom langs op de kerstmarkt van Landen of bestel online voor levering voor de feestdagen.</p>
            <Link href="/shop">Shop cadeaus</Link>
          </div>
        </div>
      </section>

      {modalProduct && (
        <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />
      )}
    </>
  );
}
