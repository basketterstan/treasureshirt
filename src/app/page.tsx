'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useState } from 'react';
import ProductModal, { Product } from '@/components/ProductModal';
import { useCart } from '@/contexts/CartContext';

export default function HomePage() {
  const [featured, setFeatured] = useState<Product[]>([]);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const { add } = useCart();

  useEffect(() => {
    const q = query(collection(db, 'products'), orderBy('createdAt', 'asc'), limit(3));
    return onSnapshot(q, snap => {
      setFeatured(snap.docs.map(d => ({ id: d.id, ...d.data() } as Product)));
    });
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">Premium Kledingmerk</p>
          <h1>Treasure<span>shirt</span></h1>
          <p className="hero-sub">Waar luxe en authenticiteit samenkomen</p>
          <Link href="/shop" className="btn">Ontdek de Collectie</Link>
        </div>
        <div className="scroll-indicator">Scroll</div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div style={{ maxWidth: '500px' }}>
          <p className="section-label">Waarom Treasureshirt</p>
          <h2 className="section-title">De <em>Kwaliteit</em> die je verdient</h2>
          <div className="divider" />
        </div>
        <div className="features-grid">
          {[
            { icon: '✦', title: 'Premium Materialen', desc: 'Uitsluitend de fijnste stoffen en materialen voor een ongeëvenaard draagcomfort.' },
            { icon: '◈', title: 'Ambachtelijk', desc: 'Elk stuk wordt met de grootste zorg en precisie vervaardigd door vakkundige handen.' },
            { icon: '◇', title: 'Exclusief', desc: 'Beperkte oplages zorgen ervoor dat jouw stuk uniek blijft en altijd bijzonder voelt.' },
            { icon: '◉', title: 'Duurzaam', desc: 'We geloven in mode die de tand des tijds doorstaat — zowel in stijl als in kwaliteit.' },
          ].map(f => (
            <div className="feature-item" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED COLLECTIE */}
      <section>
        <div className="collection-intro">
          <p className="section-label">Nieuwste Stukken</p>
          <h2 className="section-title">Uitgelichte <em>Collectie</em></h2>
          <div className="divider" />
          <p>Ontdek onze meest recente premium stukken, zorgvuldig geselecteerd voor de veeleisende klant.</p>
        </div>

        <div className="products-grid">
          {featured.map(p => (
            <div
              key={p.id}
              className="product-card"
              onClick={() => setModalProduct(p)}
            >
              <div
                className="product-image"
                style={p.imageUrl ? { backgroundImage: `url('${p.imageUrl}')`, backgroundSize: 'cover', backgroundPosition: 'center', fontSize: 0 } : undefined}
              >
                {p.badge && <span className="product-badge">{p.badge}</span>}
                {!p.imageUrl && (p.emoji || '👕')}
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

        <div style={{ marginTop: '3rem' }}>
          <Link href="/shop" className="btn">Bekijk Volledige Collectie</Link>
        </div>
      </section>

      {/* OVER ONS */}
      <section className="about">
        <div className="about-grid">
          <div className="about-visual">👕</div>
          <div className="about-text">
            <p className="section-label">Ons Verhaal</p>
            <h2 className="section-title">Over <em>Ons</em></h2>
            <div className="divider" />
            <p>Treasureshirt werd geboren uit een passie voor tijdloze elegantie en uitzonderlijke kwaliteit. Elk stuk dat we creëren is een verklaring van verfijnde smaak.</p>
            <p>Onze collectie combineert klassieke snit met hedendaagse esthetiek, waarbij we altijd de hoogste normen van vakmanschap hanteren.</p>
            <div className="about-stats">
              <div><div className="stat-number">2+</div><div className="stat-label">Jaar Ervaring</div></div>
              <div><div className="stat-number">500+</div><div className="stat-label">Tevreden Klanten</div></div>
              <div><div className="stat-number">100%</div><div className="stat-label">Premium Kwaliteit</div></div>
            </div>
          </div>
        </div>
      </section>

      {modalProduct && (
        <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />
      )}
    </>
  );
}
