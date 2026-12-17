'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { collection, query, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import ProductModal, { Product } from '@/components/ProductModal';

const CAT_COLOR: Record<string, string> = {
  'T-Shirts': 'dark-card',
  'Hoodies': 'red-card',
  'Accessoires': 'beige-card',
};

export default function ShopPage() {
  return <Suspense><ShopInner /></Suspense>;
}

const KIDS_URL_TYPES = ['-kids-', '-kidshoodie-', '-kidstrui-'];
const isKids = (p: Product) =>
  /kinder|kind\b|kids/i.test(p.name) ||
  /kinder|kind\b|kids/i.test(p.description || '') ||
  (!!p.imageUrl && KIDS_URL_TYPES.some(t => p.imageUrl!.includes(t)));

function ShopInner() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [activeFilter, setActiveFilter] = useState(() => searchParams.get('cat') || 'Alles');
  const [ageFilter, setAgeFilter] = useState<'Alles' | 'Kinderen' | 'Volwassenen'>('Alles');
  const [modalProduct, setModalProduct] = useState<Product | null>(null);

  useEffect(() => {
    const cat = searchParams.get('cat');
    setActiveFilter(cat || 'Alles');
  }, [searchParams]);

  useEffect(() => {
    const q = query(collection(db, 'products'));
    return onSnapshot(q, snap => {
      const all = snap.docs.map(d => ({ id: d.id, ...d.data() } as Product));
      setProducts(all.sort((a, b) => (a.createdAt?.seconds ?? 0) - (b.createdAt?.seconds ?? 0)));
    });
  }, []);

  const categories = ['Alles', ...new Set(products.map(p => p.category).filter(Boolean) as string[])];
  const byCat = activeFilter === 'Alles' ? products : products.filter(p => p.category === activeFilter);
  const filtered = ageFilter === 'Alles' ? byCat
    : ageFilter === 'Kinderen' ? byCat.filter(isKids)
    : byCat.filter(p => !isKids(p));

  return (
    <>
      <div className="page-hero">
        <span className="section-label">Collectie</span>
        <h1 className="page-hero-title">Handgeperst in Landen.<br />Jouw stijl, onze zorg.</h1>
        <p style={{ color: 'var(--text-muted)', maxWidth: '520px', marginTop: '.75rem', fontSize: '.95rem', lineHeight: '1.7' }}>
          T-shirts, hoodies en accessoires — met de hand geperst in Landen, België.
        </p>
      </div>

      <section style={{ maxWidth: 'var(--max)', margin: '0 auto', padding: '0 var(--pad) 96px' }}>
        <div className="filter-bar">
          {categories.map(cat => (
            <button
              key={cat}
              className={`filter-btn${activeFilter === cat ? ' active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="filter-bar" style={{ marginTop: '10px' }}>
          {(['Alles', 'Kinderen', 'Volwassenen'] as const).map(a => (
            <button
              key={a}
              className={`filter-btn${ageFilter === a ? ' active' : ''}`}
              onClick={() => setAgeFilter(a)}
            >
              {a === 'Alles' ? '👤 Alle leeftijden' : a === 'Kinderen' ? '🧒 Kinderen' : '🧑 Volwassenen'}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p style={{ color: 'var(--gray)', fontStyle: 'italic', padding: '2rem 0' }}>
            Geen producten gevonden.
          </p>
        ) : (
          <div className="products-grid">
            {filtered.map(p => (
              <div
                key={p.id}
                className="product-card"
                onClick={() => setModalProduct(p)}
              >
                <div
                  className={`product-image ${!p.imageUrl ? (CAT_COLOR[p.category || ''] || 'beige-card') : ''}`}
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
        )}
      </section>

      {modalProduct && (
        <ProductModal product={modalProduct} onClose={() => setModalProduct(null)} />
      )}
    </>
  );
}
