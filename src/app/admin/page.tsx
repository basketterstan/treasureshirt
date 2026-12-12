'use client';

import { useEffect, useState } from 'react';
import {
  collection, query, orderBy, onSnapshot, doc, updateDoc, deleteDoc,
  addDoc, writeBatch, serverTimestamp, getDoc, setDoc, getDocs, Timestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Product } from '@/components/ProductModal';

const ADMIN_EMAIL  = 'admin@treasureshirt.com';
const DEFAULT_HASH = '97f9503e5aed00dc2b170f76db62efff05e0e52b5ce5ae9d299e1966080eb286';
const SESSION_KEY  = 'ts_admin_session';

async function sha256(str: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

interface Order {
  id: string;
  orderNumber?: string;
  createdAt?: { toDate: () => Date };
  status?: string;
  items?: { name: string; quantity: number; subtotal: string | number }[];
  total?: string | number;
  userId?: string;
  shippingAddress?: { line1?: string; postal_code?: string; city?: string; name?: string };
}

type Tab = 'products' | 'orders' | 'stock';

const TEE_DESIGNS = [
  { id: 'gluhwein',    name: 'Team Glühwein' },
  { id: 'goede-smaak', name: 'Goede smaak' },
  { id: 'ikpiek',      name: 'Ik piek met kerst' },
  { id: 'kerstclub',   name: 'Kerstclub' },
  { id: 'kerstmodus',  name: 'Kerstmodus aan' },
  { id: 'kerstwarmer', name: 'Jij maakt kerst warmer' },
  { id: 'kerstzin',    name: 'Kerstzin' },
  { id: 'koekje',      name: 'Koekje erbij?' },
  { id: 'lieve',       name: 'Lieve kerstman' },
  { id: 'stillenacht', name: 'Stille nacht?' },
  { id: 'warm',        name: 'Koud weer' },
  { id: 'hohoho',      name: 'Ho ho ho maar' },
  { id: 'warme-choco', name: 'Team Warme Choco' },
];

const SIZES = ['XS','S','M','L','XL','XXL'];
const CATEGORIES = ['T-Shirts','Hoodies','Accessoires'];
const BADGES = ['','New','Bestseller','Limited','Sale'];

export default function AdminPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [passInput, setPassInput] = useState('');
  const [loginError, setLoginError] = useState('');

  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [catFilter, setCatFilter] = useState('Alles');
  const [orderFilter, setOrderFilter] = useState('Alles');
  const [tab, setTab] = useState<Tab>('products');
  const [teeStock, setTeeStock] = useState<Record<string, { adult: number; kids: number }>>({});
  const [stockEdits, setStockEdits] = useState<Record<string, { adult: number; kids: number }>>({});
  const [stockSaving, setStockSaving] = useState<string | null>(null);

  const [modal, setModal] = useState<'add' | 'edit' | null>(null);
  const [editProduct, setEditProduct] = useState<Partial<Product>>({});

  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem(SESSION_KEY) === 'ok') {
      setLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    if (!loggedIn) return;
    const q = query(collection(db, 'products'), orderBy('createdAt', 'asc'));
    return onSnapshot(q, snap => setProducts(snap.docs.map(d => ({ id: d.id, ...d.data() } as Product))));
  }, [loggedIn]);

  useEffect(() => {
    if (!loggedIn) return;
    const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
    return onSnapshot(q, snap => setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() } as Order))));
  }, [loggedIn]);

  useEffect(() => {
    if (!loggedIn) return;
    return onSnapshot(collection(db, 'teestock'), snap => {
      const s: Record<string, { adult: number; kids: number }> = {};
      snap.docs.forEach(d => { s[d.id] = { adult: d.data().adult ?? 0, kids: d.data().kids ?? 0 }; });
      setTeeStock(s);
    });
  }, [loggedIn]);

  const saveTeeStock = async (designId: string, adult: number, kids: number) => {
    setStockSaving(designId);
    const batch = writeBatch(db);
    batch.set(doc(db, 'teestock', designId), { adult, kids });
    batch.set(doc(db, 'products', `tee-${designId}`), { stock: adult }, { merge: true });
    batch.set(doc(db, 'products', `kidtee-${designId}`), { stock: kids }, { merge: true });
    await batch.commit();
    setStockSaving(null);
  };

  const syncStockFromKassa = async () => {
    const snap = await getDoc(doc(db, 'kassa_shop', 'catalog'));
    if (!snap.exists()) { alert('Kassa-catalogus niet gevonden in Firestore.'); return; }
    const kassaProds = ((snap.data() as { products?: { id: string; stock?: Record<string, number> }[] }).products) || [];
    const webSnap = await getDocs(collection(db, 'products'));
    const batch = writeBatch(db);
    let count = 0;
    for (const kp of kassaProds) {
      const total = Object.values(kp.stock || {}).reduce((s, v) => s + Number(v || 0), 0);
      const prefix = kp.id + '-';
      for (const wd of webSnap.docs) {
        if (wd.id.startsWith(prefix)) { batch.update(wd.ref, { stock: total }); count++; }
      }
    }
    await batch.commit();
    alert(`Klaar! ${count} webshop-producten bijgewerkt vanuit de kassa-voorraad.`);
  };

  const replaceKassaCatalog = async () => {
    if (!confirm('Vervangt de volledige kassa-catalogus op basis van de JSON? Stock-aantallen per kleur/maat blijven bewaard.')) return;
    const resp = await fetch('/data/kassa-catalog.json');
    const srcCat = await resp.json();
    const snap = await getDoc(doc(db, 'kassa_shop', 'catalog'));
    const oldCat = snap.exists() ? snap.data() as Record<string, unknown> : {};
    const oldProds = (oldCat.products as { id: string; stock?: Record<string, number>; price?: number; cost?: number; sizePrices?: Record<string, number>; sizeCosts?: Record<string, number>; costs?: Record<string, number> }[]) || [];
    const oldMap = Object.fromEntries(oldProds.map(p => [p.id, p]));
    type SrcProduct = { id: string; [key: string]: unknown };
    const newProds = (srcCat.products as SrcProduct[]).map(np => {
      const old = oldMap[np.id];
      if (!old) return np;
      return { ...np, stock: old.stock, price: old.price ?? np.price, cost: old.cost ?? np.cost, sizePrices: old.sizePrices, sizeCosts: old.sizeCosts, costs: old.costs };
    });
    await setDoc(doc(db, 'kassa_shop', 'catalog'), { ...oldCat, ...srcCat, products: newProds });
    alert(`Klaar! ${newProds.length} producten bijgewerkt in de kassa.`);
  };

  const syncKassaDesigns = async () => {
    if (!confirm('Voeg ontbrekende designs toe aan de kassa-catalogus? Bestaande designs blijven onaangetast.')) return;
    const resp = await fetch('/data/kassa-catalog.json');
    const catalog = await resp.json();
    const snap = await getDoc(doc(db, 'kassa_shop', 'catalog'));
    if (!snap.exists()) { alert('Kassa-catalogus niet gevonden in Firestore.'); return; }
    const kassaCat = snap.data() as { products?: { id: string; designs?: { id: string; name: string; img?: string }[] }[] };
    const products = kassaCat.products || [];
    let changed = false;
    for (const src of catalog.products as { id: string; designs?: { id: string; name: string; img?: string }[] }[]) {
      const dest = products.find(p => p.id === src.id);
      if (!dest || !src.designs?.length) continue;
      const existing = new Set((dest.designs || []).map((d: { id: string }) => d.id));
      for (const d of src.designs) {
        if (!existing.has(d.id)) { dest.designs = [...(dest.designs || []), d]; changed = true; }
      }
    }
    if (!changed) { alert('Alle designs staan al in de kassa.'); return; }
    await setDoc(doc(db, 'kassa_shop', 'catalog'), kassaCat);
    alert('Klaar! Ontbrekende designs zijn toegevoegd aan de kassa.');
  };

  const importFromCatalog = async () => {
    if (!confirm('Importeer alle kassa-producten naar de webshop? Bestaande producten worden overschreven.')) return;
    const resp = await fetch('/data/kassa-catalog.json');
    const catalog = await resp.json();
    const kindToCategory: Record<string, string> = { tee: 'T-Shirts', kidtee: 'T-Shirts', hoodie: 'Hoodies', sweater: 'Hoodies', apron: 'Accessoires', tote: 'Accessoires', bear: 'Accessoires' };
    const kindToEmoji: Record<string, string> = { tee: '👕', kidtee: '👕', hoodie: '🧥', sweater: '🧶', apron: '🧑‍🍳', tote: '🛍️', bear: '🐻' };

    const modelImg = (img: string, kind: string): string => {
      const modelKinds = ['tee', 'hoodie', 'sweater', 'apron'];
      if (img.includes('-model') || !modelKinds.includes(kind)) return `/${img}`;
      return `/${img.replace('.jpg', '-model.jpg')}`;
    };

    // Delete all existing products first
    const existing = await getDocs(collection(db, 'products'));
    if (existing.docs.length > 0) {
      const delBatch = writeBatch(db);
      existing.docs.forEach(d => delBatch.delete(d.ref));
      await delBatch.commit();
    }

    const batch = writeBatch(db);
    const now = Date.now();
    let idx = 0;

    type KassaDesign = { id: string; name: string; img: string; imgs?: Record<string, string> };
    type KassaProduct = { id: string; name: string; kind: string; price: number; sizes?: string[]; colors?: string[]; designs?: KassaDesign[]; sizePrices?: Record<string, number>; stock?: Record<string, number> };

    for (const p of catalog.products as KassaProduct[]) {
      const designs = p.designs || [];
      const colors = p.colors || [];
      const sizes = p.sizes || [];
      const price = p.sizePrices ? Math.min(...Object.values(p.sizePrices)) : p.price;
      const emoji = kindToEmoji[p.kind] || '👕';
      const category = kindToCategory[p.kind] || 'Accessoires';

      if (designs.length > 0) {
        for (const design of designs) {
          const docId = `${p.id}-${design.id}`;
          const description = `${p.name} · Kleuren: ${colors.join(', ')}`;
          const imageUrl = modelImg(design.img, p.kind);
          const imagesByColor = design.imgs
            ? Object.fromEntries(Object.entries(design.imgs).map(([c, url]) => [c, `/${url}`]))
            : undefined;
          batch.set(doc(db, 'products', docId), {
            name: design.name,
            description,
            price,
            badge: '',
            emoji,
            category,
            sizes,
            stock: 0,
            imageUrl,
            ...(imagesByColor ? { imagesByColor } : {}),
            createdAt: Timestamp.fromDate(new Date(now + idx * 300)),
          });
          idx++;
        }
      } else {
        const description = colors.length > 0 ? `Kleuren: ${colors.join(', ')}` : p.name;
        batch.set(doc(db, 'products', p.id), {
          name: p.name,
          description,
          price,
          badge: '',
          emoji,
          category,
          sizes,
          stock: 0,
          createdAt: Timestamp.fromDate(new Date(now + idx * 300)),
        });
        idx++;
      }
    }

    await batch.commit();
    alert('Klaar! Alle producten zijn bijgewerkt met afbeeldingen en voorraad.');
  };

  const handleLogin = async () => {
    setLoginError('');
    try {
      const hash = await sha256(passInput);
      const snap = await getDoc(doc(db, 'settings', 'admin'));
      const stored = snap.exists() ? snap.data().passHash : DEFAULT_HASH;
      if (hash === stored) {
        sessionStorage.setItem(SESSION_KEY, 'ok');
        setLoggedIn(true);
      } else {
        setLoginError('Verkeerd wachtwoord.');
      }
    } catch {
      setLoginError('Fout bij inloggen.');
    }
  };

  const handleLogout = () => { sessionStorage.removeItem(SESSION_KEY); setLoggedIn(false); };

  const filteredProducts = catFilter === 'Alles' ? products : products.filter(p => p.category === catFilter);
  const filteredOrders = orderFilter === 'Alles' ? orders : orders.filter(o => (o.status || 'nieuw') === orderFilter);
  const newOrdersCount = orders.filter(o => !o.status || o.status === 'nieuw').length;

  const saveProduct = async () => {
    const data = {
      name: editProduct.name || '',
      description: editProduct.description || '',
      price: parseFloat(String(editProduct.price)) || 0,
      badge: editProduct.badge || '',
      emoji: editProduct.emoji || '👕',
      category: editProduct.category || 'T-Shirts',
      stock: parseInt(String(editProduct.stock ?? 0)),
      sizes: editProduct.sizes || [],
      ...(modal === 'add' ? { createdAt: serverTimestamp() } : {}),
    };
    if (modal === 'add') {
      await addDoc(collection(db, 'products'), data);
    } else if (editProduct.id) {
      await updateDoc(doc(db, 'products', editProduct.id), data);
    }
    setModal(null);
    setEditProduct({});
  };

  const deleteProduct = async (id: string) => {
    if (!confirm('Product verwijderen?')) return;
    await deleteDoc(doc(db, 'products', id));
  };

  const updateOrderStatus = async (id: string, status: string) => {
    await updateDoc(doc(db, 'orders', id), { status });
  };

  if (!loggedIn) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'radial-gradient(ellipse at center, rgba(201,168,76,.06) 0%, transparent 70%)' }}>
        <div style={{ width: '100%', maxWidth: '380px', padding: '3rem 2.5rem', border: '1px solid rgba(201,168,76,.25)', background: 'var(--dark-gray)' }}>
          <p style={{ textAlign: 'center', fontSize: '1.2rem', letterSpacing: '.35em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '.5rem' }}>Treasureshirt</p>
          <p style={{ textAlign: 'center', fontSize: '.7rem', letterSpacing: '.25em', textTransform: 'uppercase', color: 'var(--gray)', marginBottom: '2.5rem' }}>Admin Dashboard</p>
          <div className="form-group">
            <label>Wachtwoord</label>
            <input type="password" value={passInput} onChange={e => setPassInput(e.target.value)} placeholder="••••••••" onKeyDown={e => e.key === 'Enter' && handleLogin()} autoFocus />
          </div>
          {loginError && <p style={{ color: '#e74c3c', fontSize: '.75rem', textAlign: 'center', marginBottom: '.75rem' }}>{loginError}</p>}
          <button className="btn btn-filled" style={{ width: '100%', marginTop: '.5rem', textAlign: 'center' }} onClick={handleLogin}>Inloggen</button>
        </div>
      </div>
    );
  }

  const statCards = [
    { num: products.length, lbl: 'Producten' },
    { num: products.reduce((s, p) => s + (p.stock || 0), 0), lbl: 'Items op Voorraad' },
    { num: products.filter(p => (p.stock || 0) <= 5).length, lbl: 'Lage Voorraad' },
    { num: orders.length, lbl: 'Totaal Bestellingen' },
  ];

  return (
    <>
      {/* Admin Nav */}
      <div style={{ background: 'var(--dark-gray)', borderBottom: '1px solid rgba(201,168,76,.2)', padding: '0 2rem', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
        <span style={{ fontSize: '1rem', letterSpacing: '.3em', textTransform: 'uppercase', color: 'var(--gold)' }}>Admin</span>
        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          {(['products', 'orders', 'stock'] as Tab[]).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ background: 'none', border: 'none', fontFamily: 'inherit', fontSize: '.7rem', letterSpacing: '.2em', textTransform: 'uppercase', cursor: 'pointer', color: tab === t ? 'var(--gold)' : 'var(--gray)', borderBottom: tab === t ? '1px solid var(--gold)' : '1px solid transparent', paddingBottom: '2px' }}>
              {t === 'products' ? 'Producten' : t === 'stock' ? 'T-shirt Stock' : <>Bestellingen{newOrdersCount > 0 && <span style={{ background: '#e74c3c', color: '#fff', fontSize: '.6rem', padding: '.1rem .4rem', borderRadius: '50%', marginLeft: '.3rem' }}>{newOrdersCount}</span>}</>}
            </button>
          ))}
          <button onClick={handleLogout} style={{ background: 'transparent', border: '1px solid rgba(201,168,76,.3)', color: 'var(--gray)', padding: '.4rem 1rem', fontFamily: 'inherit', fontSize: '.65rem', letterSpacing: '.2em', textTransform: 'uppercase', cursor: 'pointer' }}>
            Uitloggen
          </button>
        </div>
      </div>

      <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          {statCards.map(s => (
            <div key={s.lbl} style={{ background: 'var(--dark-gray)', border: '1px solid rgba(201,168,76,.15)', padding: '1.5rem', borderLeft: '3px solid var(--gold)' }}>
              <div style={{ fontSize: '2.2rem', color: 'var(--gold)', fontWeight: 300, letterSpacing: '.05em' }}>{s.num}</div>
              <div style={{ fontSize: '.65rem', color: 'var(--gray)', letterSpacing: '.25em', textTransform: 'uppercase', marginTop: '.25rem' }}>{s.lbl}</div>
            </div>
          ))}
        </div>

        {tab === 'products' && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', paddingBottom: '.75rem', borderBottom: '1px solid rgba(201,168,76,.15)' }}>
              <h2 style={{ fontSize: '1rem', letterSpacing: '.2em', textTransform: 'uppercase', fontWeight: 400 }}>Producten</h2>
              <div style={{ display: 'flex', gap: '.75rem' }}>
                <button className="btn" style={{ padding: '.6rem 1.4rem', fontSize: '.7rem', border: '1px solid rgba(201,168,76,.4)', color: 'var(--gold)' }} onClick={syncStockFromKassa}>↕ Sync kassa → webshop stock</button>
                <button className="btn" style={{ padding: '.6rem 1.4rem', fontSize: '.7rem', border: '1px solid rgba(201,168,76,.4)', color: 'var(--gold)' }} onClick={replaceKassaCatalog}>⟳ Vervang kassa-catalog</button>
                <button className="btn" style={{ padding: '.6rem 1.4rem', fontSize: '.7rem', border: '1px solid rgba(201,168,76,.4)', color: 'var(--gold)' }} onClick={syncKassaDesigns}>↑ Sync designs naar kassa</button>
                <button className="btn" style={{ padding: '.6rem 1.4rem', fontSize: '.7rem', border: '1px solid rgba(201,168,76,.4)', color: 'var(--gold)' }} onClick={importFromCatalog}>↓ Importeer kassa-producten</button>
                <button className="btn btn-filled" style={{ padding: '.6rem 1.4rem', fontSize: '.7rem' }} onClick={() => { setEditProduct({}); setModal('add'); }}>+ Nieuw Product</button>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
              {['Alles', ...new Set(products.map(p => p.category).filter(Boolean) as string[])].map(c => (
                <button key={c} onClick={() => setCatFilter(c)} style={{ background: 'transparent', border: `1px solid ${catFilter === c ? 'var(--gold)' : 'rgba(201,168,76,.2)'}`, color: catFilter === c ? 'var(--gold)' : 'var(--gray)', padding: '.4rem 1rem', fontFamily: 'inherit', fontSize: '.65rem', letterSpacing: '.2em', textTransform: 'uppercase', cursor: 'pointer' }}>
                  {c}
                </button>
              ))}
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '3rem' }}>
              <thead>
                <tr>
                  {['Product', 'Prijs', 'Badge', 'Voorraad', 'Acties'].map(h => (
                    <th key={h} style={{ textAlign: 'left', fontSize: '.6rem', letterSpacing: '.3em', textTransform: 'uppercase', color: 'var(--gray)', padding: '.75rem 1rem', borderBottom: '1px solid rgba(201,168,76,.15)', fontWeight: 400 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map(p => {
                  return (
                    <tr key={p.id}>
                      <td style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,.05)' }}>
                        <div style={{ fontSize: '.95rem', letterSpacing: '.1em' }}>{p.emoji || '👕'} {p.name}</div>
                        <div style={{ fontSize: '.8rem', color: 'var(--gray)', fontStyle: 'italic' }}>{p.description}</div>
                        {p.category && <div style={{ fontSize: '.6rem', color: 'rgba(201,168,76,.5)', letterSpacing: '.2em', textTransform: 'uppercase', marginTop: '.2rem' }}>{p.category}</div>}
                      </td>
                      <td style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,.05)', color: 'var(--gold)', fontSize: '1rem' }}>€ {p.price}</td>
                      <td style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,.05)' }}>
                        {p.badge ? <span style={{ background: 'var(--gold)', color: 'var(--black)', fontSize: '.6rem', letterSpacing: '.15em', textTransform: 'uppercase', padding: '.2rem .6rem', fontWeight: 700 }}>{p.badge}</span> : <span style={{ color: 'var(--gray)', fontStyle: 'italic', fontSize: '.75rem' }}>—</span>}
                      </td>
                      <td style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,.05)', color: (p.stock || 0) <= 5 ? '#e74c3c' : '#27ae60' }}>{p.stock || 0}</td>
                      <td style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,.05)' }}>
                        <div style={{ display: 'flex', gap: '.5rem' }}>
                          <button onClick={() => { setEditProduct(p); setModal('edit'); }} style={{ background: 'transparent', border: '1px solid rgba(201,168,76,.3)', color: 'var(--gray)', padding: '.4rem .8rem', fontFamily: 'inherit', fontSize: '.65rem', letterSpacing: '.15em', textTransform: 'uppercase', cursor: 'pointer' }}>Bewerk</button>
                          <button onClick={() => deleteProduct(p.id)} style={{ background: 'transparent', border: '1px solid rgba(192,57,43,.4)', color: '#e74c3c', padding: '.4rem .8rem', fontFamily: 'inherit', fontSize: '.65rem', letterSpacing: '.15em', textTransform: 'uppercase', cursor: 'pointer' }}>Verwijder</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </>
        )}

        {tab === 'orders' && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', paddingBottom: '.75rem', borderBottom: '1px solid rgba(201,168,76,.15)' }}>
              <h2 style={{ fontSize: '1rem', letterSpacing: '.2em', textTransform: 'uppercase', fontWeight: 400 }}>Bestellingen</h2>
            </div>

            <div style={{ display: 'flex', gap: '.75rem', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
              {['Alles', 'nieuw', 'verwerkt', 'verzonden', 'geleverd'].map(s => (
                <button key={s} onClick={() => setOrderFilter(s)} style={{ background: 'transparent', border: `1px solid ${orderFilter === s ? 'var(--gold)' : 'rgba(201,168,76,.2)'}`, color: orderFilter === s ? 'var(--gold)' : 'var(--gray)', padding: '.4rem 1rem', fontFamily: 'inherit', fontSize: '.65rem', letterSpacing: '.2em', textTransform: 'uppercase', cursor: 'pointer' }}>
                  {s} {s !== 'Alles' && <span style={{ fontSize: '.55rem' }}>({orders.filter(o => (o.status || 'nieuw') === s).length})</span>}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {filteredOrders.map(o => {
                const date = o.createdAt?.toDate
                  ? o.createdAt.toDate().toLocaleDateString('nl-BE', { day: '2-digit', month: 'long', year: 'numeric' })
                  : '—';
                const address = o.shippingAddress;
                return (
                  <div key={o.id} style={{ background: 'var(--dark-gray)', border: '1px solid rgba(201,168,76,.1)', padding: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '.5rem' }}>
                      <span style={{ color: 'var(--gold)', fontSize: '.8rem', letterSpacing: '.15em' }}>#{o.orderNumber || o.id.slice(-8).toUpperCase()}</span>
                      <span style={{ color: 'var(--gray)', fontSize: '.75rem', fontStyle: 'italic' }}>{date}</span>
                      {address?.name && <span style={{ color: 'var(--white)', fontSize: '.82rem' }}>{address.name}</span>}
                      <select
                        value={o.status || 'nieuw'}
                        onChange={e => updateOrderStatus(o.id, e.target.value)}
                        style={{ background: 'var(--black)', border: '1px solid rgba(201,168,76,.3)', color: 'var(--white)', fontFamily: 'inherit', fontSize: '.7rem', padding: '.3rem .5rem', cursor: 'pointer', outline: 'none', letterSpacing: '.1em', textTransform: 'uppercase' }}
                      >
                        {['nieuw','verwerkt','verzonden','geleverd','geannuleerd'].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '.35rem', fontSize: '.82rem', color: 'var(--gray)', marginBottom: '1rem' }}>
                      {(o.items || []).map((item, i) => (
                        <span key={i}>{item.quantity}× {item.name} — € {parseFloat(String(item.subtotal)).toFixed(2).replace('.', ',')}</span>
                      ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '.75rem', borderTop: '1px solid rgba(255,255,255,.06)' }}>
                      {address?.line1 && <span style={{ fontSize: '.75rem', color: 'var(--gray)', fontStyle: 'italic' }}>{address.line1}, {address.postal_code} {address.city}</span>}
                      <span style={{ color: 'var(--gold)', fontSize: '1rem', marginLeft: 'auto' }}>Totaal: <strong>€ {parseFloat(String(o.total)).toFixed(2).replace('.', ',')}</strong></span>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {tab === 'stock' && (() => {
          const totalAdult = TEE_DESIGNS.reduce((s, d) => s + (stockEdits[d.id]?.adult ?? teeStock[d.id]?.adult ?? 0), 0);
          const totalKids  = TEE_DESIGNS.reduce((s, d) => s + (stockEdits[d.id]?.kids  ?? teeStock[d.id]?.kids  ?? 0), 0);
          return (
            <>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', paddingBottom: '.75rem', borderBottom: '1px solid rgba(201,168,76,.15)' }}>
                <h2 style={{ fontSize: '1rem', letterSpacing: '.2em', textTransform: 'uppercase', fontWeight: 400 }}>T-shirt Stock</h2>
                <div style={{ display: 'flex', gap: '2rem' }}>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.6rem', color: 'var(--gold)', fontWeight: 300 }}>{totalAdult}</div>
                    <div style={{ fontSize: '.6rem', color: 'var(--gray)', letterSpacing: '.2em', textTransform: 'uppercase' }}>Volwassen</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.6rem', color: 'var(--gold)', fontWeight: 300 }}>{totalKids}</div>
                    <div style={{ fontSize: '.6rem', color: 'var(--gray)', letterSpacing: '.2em', textTransform: 'uppercase' }}>Kinderen</div>
                  </div>
                </div>
              </div>

              <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '3rem' }}>
                <thead>
                  <tr>
                    {['Figuur / Design', 'Volwassen', 'Kinderen', ''].map(h => (
                      <th key={h} style={{ textAlign: 'left', fontSize: '.6rem', letterSpacing: '.3em', textTransform: 'uppercase', color: 'var(--gray)', padding: '.75rem 1rem', borderBottom: '1px solid rgba(201,168,76,.15)', fontWeight: 400 }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TEE_DESIGNS.map(d => {
                    const adult = stockEdits[d.id]?.adult ?? teeStock[d.id]?.adult ?? 0;
                    const kids  = stockEdits[d.id]?.kids  ?? teeStock[d.id]?.kids  ?? 0;
                    const dirty = stockEdits[d.id] !== undefined;
                    const saving = stockSaving === d.id;
                    return (
                      <tr key={d.id}>
                        <td style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,.05)', fontSize: '.9rem', letterSpacing: '.05em' }}>{d.name}</td>
                        <td style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,.05)' }}>
                          <input
                            type="number"
                            min={0}
                            value={adult}
                            onChange={e => setStockEdits(prev => ({ ...prev, [d.id]: { adult: parseInt(e.target.value) || 0, kids: prev[d.id]?.kids ?? teeStock[d.id]?.kids ?? 0 } }))}
                            style={{ width: '80px', background: 'var(--black)', border: '1px solid rgba(201,168,76,.3)', color: 'var(--white)', fontFamily: 'inherit', fontSize: '.9rem', padding: '.4rem .6rem', outline: 'none', textAlign: 'center' }}
                          />
                        </td>
                        <td style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,.05)' }}>
                          <input
                            type="number"
                            min={0}
                            value={kids}
                            onChange={e => setStockEdits(prev => ({ ...prev, [d.id]: { adult: prev[d.id]?.adult ?? teeStock[d.id]?.adult ?? 0, kids: parseInt(e.target.value) || 0 } }))}
                            style={{ width: '80px', background: 'var(--black)', border: '1px solid rgba(201,168,76,.3)', color: 'var(--white)', fontFamily: 'inherit', fontSize: '.9rem', padding: '.4rem .6rem', outline: 'none', textAlign: 'center' }}
                          />
                        </td>
                        <td style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,.05)' }}>
                          <button
                            disabled={saving || !dirty}
                            onClick={async () => {
                              await saveTeeStock(d.id, adult, kids);
                              setStockEdits(prev => { const n = { ...prev }; delete n[d.id]; return n; });
                            }}
                            style={{ background: dirty ? 'var(--gold)' : 'transparent', border: `1px solid ${dirty ? 'var(--gold)' : 'rgba(201,168,76,.2)'}`, color: dirty ? 'var(--black)' : 'var(--gray)', padding: '.4rem 1rem', fontFamily: 'inherit', fontSize: '.65rem', letterSpacing: '.2em', textTransform: 'uppercase', cursor: dirty ? 'pointer' : 'default', opacity: saving ? 0.5 : 1, fontWeight: dirty ? 700 : 400 }}
                          >
                            {saving ? '…' : 'Sla op'}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </>
          );
        })()}
      </div>

      {/* Product Modal */}
      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.85)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
          <div style={{ background: 'var(--dark-gray)', border: '1px solid rgba(201,168,76,.25)', width: '100%', maxWidth: '520px', padding: '2.5rem', maxHeight: '90vh', overflowY: 'auto' }}>
            <h3 style={{ fontSize: '1rem', letterSpacing: '.2em', textTransform: 'uppercase', marginBottom: '2rem', color: 'var(--gold)', fontWeight: 400 }}>
              {modal === 'add' ? 'Nieuw Product' : 'Product Bewerken'}
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Naam</label>
                <input value={editProduct.name || ''} onChange={e => setEditProduct(p => ({ ...p, name: e.target.value }))} placeholder="Product naam" />
              </div>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Beschrijving</label>
                <input value={editProduct.description || ''} onChange={e => setEditProduct(p => ({ ...p, description: e.target.value }))} placeholder="Korte beschrijving" />
              </div>
              <div className="form-group">
                <label>Prijs (€)</label>
                <input type="number" value={editProduct.price || ''} onChange={e => setEditProduct(p => ({ ...p, price: parseFloat(e.target.value) }))} placeholder="89" />
              </div>
              <div className="form-group">
                <label>Voorraad</label>
                <input type="number" value={editProduct.stock ?? ''} onChange={e => setEditProduct(p => ({ ...p, stock: parseInt(e.target.value) }))} placeholder="20" />
              </div>
              <div className="form-group">
                <label>Categorie</label>
                <select value={editProduct.category || 'T-Shirts'} onChange={e => setEditProduct(p => ({ ...p, category: e.target.value }))} style={{ background: 'var(--black)', border: '1px solid rgba(201,168,76,.3)', color: 'var(--white)', fontFamily: 'inherit', fontSize: '.9rem', padding: '.6rem .5rem', outline: 'none', width: '100%' }}>
                  {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Badge</label>
                <select value={editProduct.badge || ''} onChange={e => setEditProduct(p => ({ ...p, badge: e.target.value }))} style={{ background: 'var(--black)', border: '1px solid rgba(201,168,76,.3)', color: 'var(--white)', fontFamily: 'inherit', fontSize: '.9rem', padding: '.6rem .5rem', outline: 'none', width: '100%' }}>
                  {BADGES.map(b => <option key={b} value={b}>{b || '— Geen badge —'}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Emoji</label>
                <input value={editProduct.emoji || '👕'} onChange={e => setEditProduct(p => ({ ...p, emoji: e.target.value }))} placeholder="👕" />
              </div>
              <div className="form-group" style={{ gridColumn: '1/-1' }}>
                <label>Maten</label>
                <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap', marginTop: '.25rem' }}>
                  {SIZES.map(s => {
                    const active = (editProduct.sizes || []).includes(s);
                    return (
                      <button
                        key={s}
                        type="button"
                        style={{ background: active ? 'var(--gold)' : 'transparent', border: `1px solid ${active ? 'var(--gold)' : 'rgba(201,168,76,.3)'}`, color: active ? 'var(--black)' : 'var(--gray)', padding: '.4rem .75rem', fontFamily: 'inherit', fontSize: '.75rem', cursor: 'pointer' }}
                        onClick={() => setEditProduct(p => ({
                          ...p,
                          sizes: active ? (p.sizes || []).filter(x => x !== s) : [...(p.sizes || []), s],
                        }))}
                      >
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(201,168,76,.1)' }}>
              <button onClick={() => { setModal(null); setEditProduct({}); }} style={{ background: 'transparent', border: '1px solid rgba(201,168,76,.3)', color: 'var(--gray)', padding: '.6rem 1.4rem', fontFamily: 'inherit', fontSize: '.7rem', letterSpacing: '.25em', textTransform: 'uppercase', cursor: 'pointer' }}>Annuleer</button>
              <button onClick={saveProduct} className="btn btn-filled" style={{ padding: '.6rem 1.4rem', fontSize: '.7rem' }}>Opslaan</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
