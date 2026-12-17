'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { collection, query, where, limit, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import ProductModal, { Product } from '@/components/ProductModal';

function useCountdown(target: Date) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, target.getTime() - Date.now());
      setTime({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff % 86400000) / 3600000),
        m: Math.floor((diff % 3600000) / 60000),
        s: Math.floor((diff % 60000) / 1000),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return time;
}

const DROP_END = new Date('2026-12-31T23:59:59');

export default function HomePage() {
  const [dropProducts, setDropProducts] = useState<Product[]>([]);
  const [originalProducts, setOriginalProducts] = useState<Product[]>([]);
  const [archiveProducts, setArchiveProducts] = useState<Product[]>([]);
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const countdown = useCountdown(DROP_END);

  useEffect(() => {
    const qDrop = query(collection(db, 'products'), where('isDrop', '==', true), limit(4));
    const unsubDrop = onSnapshot(qDrop, snap => {
      const docs = snap.docs.map(d => ({ id: d.id, ...d.data() } as Product));
      docs.sort((a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0));
      setDropProducts(docs);
    });

    const qOriginal = query(collection(db, 'products'), where('isOriginal', '==', true), limit(4));
    const unsubOriginal = onSnapshot(qOriginal, snap => {
      const docs = snap.docs.map(d => ({ id: d.id, ...d.data() } as Product));
      docs.sort((a, b) => (a.createdAt?.seconds ?? 0) - (b.createdAt?.seconds ?? 0));
      setOriginalProducts(docs);
    });

    const qArchive = query(collection(db, 'products'), where('isArchive', '==', true), limit(4));
    const unsubArchive = onSnapshot(qArchive, snap => {
      const docs = snap.docs.map(d => ({ id: d.id, ...d.data() } as Product));
      docs.sort((a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0));
      setArchiveProducts(docs);
    });

    return () => { unsubDrop(); unsubOriginal(); unsubArchive(); };
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <>
      {/* ── HERO ── */}
      <section className="home-hero">
        <div className="hero-left">
          <span className="hero-label">Drop 01 — December 2026</span>
          <h1 className="hero-h1">
            Handgeperst.<br />
            Gelimiteerd.<br />
            <em>Van hier.</em>
          </h1>
          <p className="hero-desc">
            Elke maand een nieuwe drop vanuit Landen.
            Kleine oplage. Eigen ontwerp. Met de hand geperst.
          </p>
          <div className="hero-cta">
            <Link href="/shop?cat=drops" className="btn btn-dark">Bekijk Drop 01</Link>
            <Link href="/shop?cat=The+Original" className="btn btn-ghost">The Original</Link>
          </div>
        </div>
        <div className="hero-right">
          <div
            className="hero-image-block"
            style={{
              backgroundImage: dropProducts[0]?.imageUrl
                ? `url('${dropProducts[0].imageUrl}')`
                : `url('/images/drop01-hero.jpg')`,
            }}
            onClick={() => dropProducts[0] && setModalProduct(dropProducts[0])}
          >
            <div className="hero-image-tag">Drop 01</div>
          </div>
        </div>
      </section>

      {/* ── FEATURES BAR ── */}
      <div className="features-bar">
        <div className="feature-col">
          <span className="feature-num">01</span>
          <span className="feature-text">Handgeperst<br />in Landen</span>
        </div>
        <div className="feature-col">
          <span className="feature-num">02</span>
          <span className="feature-text">Gelimiteerde<br />oplage</span>
        </div>
        <div className="feature-col">
          <span className="feature-num">03</span>
          <span className="feature-text">Levering<br />BE &amp; NL</span>
        </div>
        <div className="feature-col">
          <span className="feature-num">04</span>
          <span className="feature-text">14 dagen<br />retour</span>
        </div>
      </div>

      {/* ── DROP 01 GRID ── */}
      <section className="drop-section">
        <div className="drop-section-header">
          <div>
            <span className="section-label">Nu beschikbaar</span>
            <h2 className="section-title">Drop 01 — December 2026</h2>
          </div>
          <div className="drop-countdown">
            <span className="countdown-label">Sluit over</span>
            <div className="countdown-timer">
              <span>{pad(countdown.d)}<small>d</small></span>
              <span>{pad(countdown.h)}<small>h</small></span>
              <span>{pad(countdown.m)}<small>m</small></span>
              <span>{pad(countdown.s)}<small>s</small></span>
            </div>
          </div>
        </div>

        <div className="products-grid">
          {dropProducts.length > 0
            ? dropProducts.map(p => (
                <ProductCard key={p.id} product={p} onClick={() => setModalProduct(p)} />
              ))
            : [0, 1, 2, 3].map(i => <ProductCardSkeleton key={i} index={i} />)
          }
        </div>
        <div className="section-footer">
          <Link href="/shop?cat=drops" className="btn btn-outline">Alle drop producten</Link>
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="story-section">
        <div className="story-inner">
          <div className="story-text">
            <span className="story-label">Ons verhaal</span>
            <h2 className="story-h2">
              Elk stuk begint<br />met een idee<br />in Landen.
            </h2>
            <p className="story-body">
              Treasureshirt is geen fabriek. Elk ontwerp wordt met de hand geperst op
              kwaliteitskleding, in kleine oplages. Geen overproductie. Geen wegwerpmode.
              Gewoon iets goed maken, dicht bij huis.
            </p>
            <div className="story-stats">
              <div className="story-stat">
                <span className="story-stat-num">2024</span>
                <span className="story-stat-label">Opgericht</span>
              </div>
              <div className="story-stat">
                <span className="story-stat-num">100%</span>
                <span className="story-stat-label">Handgeperst</span>
              </div>
              <div className="story-stat">
                <span className="story-stat-num">Landen</span>
                <span className="story-stat-label">België</span>
              </div>
            </div>
            <Link href="/contact" className="btn btn-gold">Neem contact op</Link>
          </div>
          <div className="story-img" style={{ backgroundImage: `url('/images/original-black.jpg')` }} />
        </div>
      </section>

      {/* ── THE ORIGINAL ── */}
      <section className="original-section">
        <div className="original-banner">
          <div className="original-banner-img" style={{ backgroundImage: `url('/images/original-hero.jpg')` }} />
          <div className="original-banner-overlay">
            <span className="section-label" style={{ color: 'rgba(242,240,235,.55)' }}>Altijd beschikbaar</span>
            <h2 className="original-banner-title">The Original</h2>
            <p className="original-banner-desc">Tijdloze basics. Altijd op voorraad. Geen countdown nodig.</p>
            <Link href="/shop?cat=The+Original" className="btn btn-gold">Bekijk collectie</Link>
          </div>
        </div>

        <div className="products-grid" style={{ marginTop: '48px' }}>
          {originalProducts.length > 0
            ? originalProducts.map(p => (
                <ProductCard key={p.id} product={p} onClick={() => setModalProduct(p)} />
              ))
            : [0, 1, 2, 3].map(i => <ProductCardSkeleton key={i} index={i} />)
          }
        </div>
        <div className="section-footer">
          <Link href="/shop?cat=The+Original" className="btn btn-outline">Alle Original producten</Link>
        </div>
      </section>

      {/* ── CLUBS ── */}
      <section className="clubs-section">
        <div className="clubs-inner">
          <div className="clubs-text">
            <span className="section-label">Clubs &amp; verenigingen</span>
            <h2 className="section-title">Teamkledij<br />op maat.</h2>
            <p>
              Sportclub, vriendengroep of bedrijf — wij drukken jullie
              logo op kwaliteitskleding. Scherpe groepsprijs vanaf 10 stuks.
              T-shirts, hoodies, poloshirts, caps en meer.
            </p>
            <div className="clubs-specs">
              <div className="clubs-spec">
                <span className="clubs-spec-name">T-shirt</span>
                <span className="clubs-spec-detail">WK302 · 180g · XS–4XL + kids</span>
              </div>
              <div className="clubs-spec">
                <span className="clubs-spec-name">Hoodie</span>
                <span className="clubs-spec-detail">IB402 · 280g · XS–4XL + kids</span>
              </div>
            </div>
            <div className="clubs-cta">
              <Link href="/contact" className="btn btn-dark">Vraag een offerte</Link>
              <Link href="/clubs" className="btn btn-ghost">Meer info</Link>
            </div>
          </div>
          <div className="clubs-visual">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', height: '100%' }}>
              <div style={{ backgroundImage: `url('/images/ib402/PS_IB402_IDEALBLACK.png')`, backgroundSize: 'cover', backgroundPosition: 'center', aspectRatio: '3/4', background: 'var(--bg-sand)' }} />
              <div style={{ backgroundImage: `url('/images/wk302/PS_WK302_NAVY.png')`, backgroundSize: 'cover', backgroundPosition: 'center', aspectRatio: '3/4', background: 'var(--bg-sand)', marginTop: '24px' }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── ARCHIVE ── */}
      {archiveProducts.length > 0 && (
        <section className="archive-section">
          <div className="archive-header">
            <span className="section-label">Vorige drops</span>
            <h2 className="section-title">Archief</h2>
          </div>
          <div className="products-grid products-grid-archive">
            {archiveProducts.map(p => (
              <ProductCard key={p.id} product={p} onClick={() => setModalProduct(p)} isArchive />
            ))}
          </div>
        </section>
      )}

      {/* ── NEWSLETTER ── */}
      <section className="newsletter-section">
        <span className="section-label">Op de hoogte blijven</span>
        <h2 className="newsletter-h2">Mis geen drop.</h2>
        <p className="newsletter-desc">
          Schrijf je in en krijg een seintje zodra de volgende drop live gaat.
          Geen spam. Gewoon nieuws dat telt.
        </p>
        <form
          className="newsletter-form"
          onSubmit={e => {
            e.preventDefault();
            const form = e.target as HTMLFormElement;
            const email = (form.elements.namedItem('email') as HTMLInputElement).value;
            if (email) {
              window.location.href = `mailto:contact@treasureshirt.com?subject=Nieuwsbrief&body=Schrijf me in: ${email}`;
            }
          }}
        >
          <input
            type="email"
            name="email"
            placeholder="jouw@email.be"
            required
            className="newsletter-input"
          />
          <button type="submit" className="btn btn-dark">Inschrijven</button>
        </form>
      </section>

      {modalProduct && (
        <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />
      )}
    </>
  );
}

function ProductCard({
  product,
  onClick,
  isArchive = false,
}: {
  product: Product;
  onClick: () => void;
  isArchive?: boolean;
}) {
  return (
    <div className={`product-card${isArchive ? ' product-card-archive' : ''}`} onClick={onClick}>
      <div
        className="product-image"
        style={product.imageUrl
          ? { backgroundImage: `url('${product.imageUrl}')`, backgroundSize: 'cover', backgroundPosition: 'center' }
          : undefined}
      >
        {!product.imageUrl && <span className="product-emoji">{product.emoji || '👕'}</span>}
        {product.badge && <span className="product-badge">{product.badge}</span>}
        {isArchive && <span className="product-badge product-badge-archive">Archief</span>}
        <div className="product-img-overlay">Bekijk</div>
      </div>
      <div className="product-info">
        <div className="product-info-top">
          <h3 className="product-name">{product.name}</h3>
          <span className="product-price">€ {product.price}</span>
        </div>
        <p className="product-desc">{product.description}</p>
        <button
          className="btn-add-cart"
          onClick={e => { e.stopPropagation(); onClick(); }}
        >
          Voeg toe
        </button>
      </div>
    </div>
  );
}

function ProductCardSkeleton({ index }: { index: number }) {
  return (
    <div className="product-card product-card-skeleton">
      <div className={`product-image product-image-placeholder-${index}`} />
      <div className="product-info">
        <div className="skeleton-line skeleton-name" />
        <div className="skeleton-line skeleton-desc" />
        <div className="skeleton-line skeleton-btn" />
      </div>
    </div>
  );
}
