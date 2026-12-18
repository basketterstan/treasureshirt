'use client';

import { useEffect, useState } from 'react';
import {
  collection, query, onSnapshot, doc, updateDoc,
  deleteDoc, addDoc, serverTimestamp, getDoc,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Product } from '@/components/ProductModal';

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
  items?: { name: string; quantity: number; subtotal: string | number; size?: string; color?: string }[];
  total?: string | number;
  shippingAddress?: { line1?: string; postal_code?: string; city?: string; name?: string };
}

type Tab = 'products' | 'orders';

const SIZES  = ['XS','S','M','L','XL','XXL'];
const COLORS = ['Black','Navy','Forest Green','White','Sand'];
const BADGES = ['','New','Bestseller','Limited','Sold Out'];

const A = {
  bg:     '#111110',
  bg2:    '#1A1A19',
  border: 'rgba(201,169,97,.2)',
  gold:   '#C9A961',
  muted:  '#6B6862',
  text:   '#D6D2C9',
  white:  '#F2F0EB',
  red:    '#c0392b',
};

const inputStyle: React.CSSProperties = {
  width: '100%', background: '#0D0D0C', border: `1px solid ${A.border}`,
  color: A.white, fontFamily: 'inherit', fontSize: '14px',
  padding: '10px 14px', outline: 'none',
};
const labelStyle: React.CSSProperties = {
  fontFamily: "'JetBrains Mono', monospace", fontSize: '10px',
  letterSpacing: '0.14em', textTransform: 'uppercase' as const,
  color: A.muted, marginBottom: '6px', display: 'block',
};

export default function AdminPage() {
  const [loggedIn, setLoggedIn]   = useState(false);
  const [passInput, setPassInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [products, setProducts]   = useState<Product[]>([]);
  const [orders, setOrders]       = useState<Order[]>([]);
  const [tab, setTab]             = useState<Tab>('products');
  const [orderFilter, setOrderFilter] = useState('Alles');
  const [modal, setModal]         = useState<'add' | 'edit' | null>(null);
  const [form, setForm]           = useState<Partial<Product & { isDrop?: boolean; isOriginal?: boolean; isArchive?: boolean; imageUrl?: string; colors?: string[] }>>({});
  const [saving, setSaving]       = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && sessionStorage.getItem(SESSION_KEY) === 'ok') setLoggedIn(true);
  }, []);

  useEffect(() => {
    if (!loggedIn) return;
    const q = query(collection(db, 'products'));
    return onSnapshot(q, snap => {
      const all = snap.docs.map(d => ({ id: d.id, ...d.data() } as Product));
      setProducts(all.sort((a, b) => (b.createdAt?.seconds ?? 0) - (a.createdAt?.seconds ?? 0)));
    });
  }, [loggedIn]);

  useEffect(() => {
    if (!loggedIn) return;
    const q = query(collection(db, 'orders'));
    return onSnapshot(q, snap => {
      const all = snap.docs.map(d => ({ id: d.id, ...d.data() } as Order));
      setOrders(all.sort((a, b) => {
        const ta = a.createdAt?.toDate?.().getTime() ?? 0;
        const tb = b.createdAt?.toDate?.().getTime() ?? 0;
        return tb - ta;
      }));
    });
  }, [loggedIn]);

  const handleLogin = async () => {
    setLoginError('');
    try {
      const hash = await sha256(passInput);
      const snap = await getDoc(doc(db, 'settings', 'admin'));
      const stored = snap.exists() ? snap.data().passHash : DEFAULT_HASH;
      if (hash === stored) { sessionStorage.setItem(SESSION_KEY, 'ok'); setLoggedIn(true); }
      else setLoginError('Verkeerd wachtwoord.');
    } catch { setLoginError('Fout bij inloggen.'); }
  };

  const openAdd  = () => { setForm({ sizes: ['S','M','L','XL'], colors: [], isDrop: false, isOriginal: false, isArchive: false }); setModal('add'); };
  const openEdit = (p: Product) => { setForm(p as typeof form); setModal('edit'); };
  const closeModal = () => { setModal(null); setForm({}); };

  const saveProduct = async () => {
    setSaving(true);
    const data = {
      name:        form.name || '',
      description: form.description || '',
      price:       parseFloat(String(form.price)) || 0,
      badge:       form.badge || '',
      stock:       parseInt(String((form as { stock?: number }).stock ?? 0)),
      sizes:       (form as { sizes?: string[] }).sizes || [],
      colors:      (form as { colors?: string[] }).colors || [],
      imageUrl:    (form as { imageUrl?: string }).imageUrl || '',
      isDrop:      !!(form as { isDrop?: boolean }).isDrop,
      isOriginal:  !!(form as { isOriginal?: boolean }).isOriginal,
      isArchive:   !!(form as { isArchive?: boolean }).isArchive,
    };
    if (modal === 'add') {
      await addDoc(collection(db, 'products'), { ...data, createdAt: serverTimestamp() });
    } else if ((form as { id?: string }).id) {
      await updateDoc(doc(db, 'products', (form as { id: string }).id), data);
    }
    setSaving(false);
    closeModal();
  };

  const deleteProduct = async (id: string) => {
    if (!confirm('Product permanent verwijderen?')) return;
    await deleteDoc(doc(db, 'products', id));
  };

  const updateOrderStatus = async (id: string, status: string) => {
    await updateDoc(doc(db, 'orders', id), { status });
  };

  const toggle = (arr: string[], val: string) =>
    arr.includes(val) ? arr.filter(x => x !== val) : [...arr, val];

  const newOrdersCount = orders.filter(o => !o.status || o.status === 'nieuw').length;
  const filteredOrders = orderFilter === 'Alles' ? orders : orders.filter(o => (o.status || 'nieuw') === orderFilter);

  /* ── LOGIN ── */
  if (!loggedIn) {
    return (
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: A.bg }}>
        <div style={{ width: '100%', maxWidth: '360px', padding: '48px 40px', border: `1px solid ${A.border}`, background: A.bg2 }}>
          <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: A.gold, textAlign: 'center', marginBottom: '8px' }}>Treasureshirt</p>
          <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: A.muted, textAlign: 'center', marginBottom: '36px' }}>Admin Dashboard</p>
          <label style={labelStyle}>Wachtwoord</label>
          <input
            type="password" value={passInput} style={{ ...inputStyle, marginBottom: '8px' }}
            placeholder="••••••••"
            onChange={e => setPassInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
            autoFocus
          />
          {loginError && <p style={{ color: A.red, fontSize: '12px', marginBottom: '8px' }}>{loginError}</p>}
          <button onClick={handleLogin} style={{ width: '100%', marginTop: '8px', padding: '14px', background: A.gold, color: A.bg, border: 'none', fontFamily: 'inherit', fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>
            Inloggen
          </button>
        </div>
      </div>
    );
  }

  /* ── DASHBOARD ── */
  const stats = [
    { n: products.length, l: 'Producten' },
    { n: products.filter(p => (p as unknown as { isDrop?: boolean }).isDrop).length, l: 'Drop producten' },
    { n: products.filter(p => (p as unknown as { isOriginal?: boolean }).isOriginal).length, l: 'The Original' },
    { n: orders.length, l: 'Bestellingen' },
  ];

  return (
    <div style={{ minHeight: '100vh', background: A.bg, color: A.text }}>
      {/* NAV */}
      <div style={{ background: A.bg2, borderBottom: `1px solid ${A.border}`, padding: '0 32px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
        <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', color: A.gold }}>Treasureshirt Admin</span>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          {(['products', 'orders'] as Tab[]).map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ background: 'none', border: 'none', fontFamily: "'JetBrains Mono',monospace", fontSize: '10px', letterSpacing: '0.16em', textTransform: 'uppercase', cursor: 'pointer', color: tab === t ? A.gold : A.muted, borderBottom: tab === t ? `1px solid ${A.gold}` : '1px solid transparent', paddingBottom: '2px' }}>
              {t === 'products' ? 'Producten' : <>Bestellingen{newOrdersCount > 0 && <span style={{ background: A.red, color: '#fff', fontSize: '9px', padding: '1px 5px', marginLeft: '6px' }}>{newOrdersCount}</span>}</>}
            </button>
          ))}
          <button onClick={() => { sessionStorage.removeItem(SESSION_KEY); setLoggedIn(false); }} style={{ background: 'transparent', border: `1px solid ${A.border}`, color: A.muted, padding: '6px 16px', fontFamily: 'inherit', fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', cursor: 'pointer' }}>
            Uitloggen
          </button>
        </div>
      </div>

      <div style={{ padding: '32px', maxWidth: '1200px', margin: '0 auto' }}>
        {/* STATS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '40px' }}>
          {stats.map(s => (
            <div key={s.l} style={{ background: A.bg2, border: `1px solid ${A.border}`, borderLeft: `3px solid ${A.gold}`, padding: '24px' }}>
              <div style={{ fontSize: '36px', color: A.gold, fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1 }}>{s.n}</div>
              <div style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '10px', color: A.muted, letterSpacing: '0.14em', textTransform: 'uppercase', marginTop: '8px' }}>{s.l}</div>
            </div>
          ))}
        </div>

        {/* ── PRODUCTS TAB ── */}
        {tab === 'products' && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', paddingBottom: '16px', borderBottom: `1px solid ${A.border}` }}>
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: A.white }}>Producten</span>
              <button onClick={openAdd} style={{ background: A.gold, border: 'none', color: A.bg, padding: '10px 24px', fontFamily: 'inherit', fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>
                + Nieuw product
              </button>
            </div>

            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  {['Product', 'Prijs', 'Type', 'Voorraad', 'Acties'].map(h => (
                    <th key={h} style={{ textAlign: 'left', fontFamily: "'JetBrains Mono',monospace", fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: A.muted, padding: '12px 16px', borderBottom: `1px solid ${A.border}`, fontWeight: 400 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {products.map(p => {
                  const pp = p as typeof p & { isDrop?: boolean; isOriginal?: boolean; isArchive?: boolean; imageUrl?: string };
                  return (
                    <tr key={p.id}>
                      <td style={{ padding: '16px', borderBottom: `1px solid rgba(255,255,255,.04)` }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          {pp.imageUrl
                            ? <div style={{ width: '44px', height: '44px', backgroundImage: `url('${pp.imageUrl}')`, backgroundSize: 'cover', backgroundPosition: 'center', flexShrink: 0 }} />
                            : <div style={{ width: '44px', height: '44px', background: '#2A2926', flexShrink: 0 }} />
                          }
                          <div>
                            <div style={{ fontSize: '14px', fontWeight: 600, color: A.white }}>{p.name}</div>
                            <div style={{ fontSize: '12px', color: A.muted, marginTop: '2px' }}>{p.description}</div>
                          </div>
                        </div>
                      </td>
                      <td style={{ padding: '16px', borderBottom: `1px solid rgba(255,255,255,.04)`, color: A.gold, fontSize: '15px', fontWeight: 600 }}>€ {p.price}</td>
                      <td style={{ padding: '16px', borderBottom: `1px solid rgba(255,255,255,.04)` }}>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {pp.isDrop      && <span style={{ background: A.gold, color: A.bg, fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 8px', fontWeight: 700 }}>Drop</span>}
                          {pp.isOriginal  && <span style={{ border: `1px solid ${A.gold}`, color: A.gold, fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 8px' }}>Original</span>}
                          {pp.isArchive   && <span style={{ border: `1px solid ${A.muted}`, color: A.muted, fontFamily: "'JetBrains Mono',monospace", fontSize: '9px', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '3px 8px' }}>Archief</span>}
                          {!pp.isDrop && !pp.isOriginal && !pp.isArchive && <span style={{ color: A.muted, fontSize: '12px' }}>—</span>}
                        </div>
                      </td>
                      <td style={{ padding: '16px', borderBottom: `1px solid rgba(255,255,255,.04)`, color: (p.stock || 0) <= 5 ? A.red : '#27ae60', fontSize: '14px', fontWeight: 600 }}>{p.stock || 0}</td>
                      <td style={{ padding: '16px', borderBottom: `1px solid rgba(255,255,255,.04)` }}>
                        <div style={{ display: 'flex', gap: '8px' }}>
                          <button onClick={() => openEdit(p)} style={{ background: 'transparent', border: `1px solid ${A.border}`, color: A.text, padding: '7px 14px', fontFamily: 'inherit', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Bewerk</button>
                          <button onClick={() => deleteProduct(p.id)} style={{ background: 'transparent', border: `1px solid rgba(192,57,43,.4)`, color: A.red, padding: '7px 14px', fontFamily: 'inherit', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>Verwijder</button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>

            {products.length === 0 && (
              <div style={{ textAlign: 'center', padding: '64px', color: A.muted, fontFamily: "'JetBrains Mono',monospace", fontSize: '12px', letterSpacing: '0.1em' }}>
                Nog geen producten. Voeg het eerste product toe.
              </div>
            )}
          </>
        )}

        {/* ── ORDERS TAB ── */}
        {tab === 'orders' && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px', paddingBottom: '16px', borderBottom: `1px solid ${A.border}` }}>
              <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '11px', letterSpacing: '0.16em', textTransform: 'uppercase', color: A.white }}>Bestellingen</span>
            </div>

            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '24px' }}>
              {['Alles', 'nieuw', 'verwerkt', 'verzonden', 'geleverd', 'geannuleerd'].map(s => (
                <button key={s} onClick={() => setOrderFilter(s)} style={{ background: 'transparent', border: `1px solid ${orderFilter === s ? A.gold : A.border}`, color: orderFilter === s ? A.gold : A.muted, padding: '7px 16px', fontFamily: "'JetBrains Mono',monospace", fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', cursor: 'pointer' }}>
                  {s} {s !== 'Alles' && <span style={{ opacity: .6 }}>({orders.filter(o => (o.status || 'nieuw') === s).length})</span>}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {filteredOrders.map(o => {
                const date = o.createdAt?.toDate
                  ? o.createdAt.toDate().toLocaleDateString('nl-BE', { day: '2-digit', month: 'long', year: 'numeric' })
                  : '—';
                const address = o.shippingAddress;
                return (
                  <div key={o.id} style={{ background: A.bg2, border: `1px solid ${A.border}`, padding: '24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', flexWrap: 'wrap', gap: '8px' }}>
                      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                        <span style={{ fontFamily: "'JetBrains Mono',monospace", color: A.gold, fontSize: '12px', letterSpacing: '0.1em' }}>#{o.orderNumber || o.id.slice(-8).toUpperCase()}</span>
                        <span style={{ color: A.muted, fontSize: '12px' }}>{date}</span>
                        {address?.name && <span style={{ color: A.white, fontSize: '14px', fontWeight: 600 }}>{address.name}</span>}
                      </div>
                      <select value={o.status || 'nieuw'} onChange={e => updateOrderStatus(o.id, e.target.value)} style={{ background: '#0D0D0C', border: `1px solid ${A.border}`, color: A.white, fontFamily: 'inherit', fontSize: '12px', padding: '6px 10px', cursor: 'pointer', outline: 'none', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                        {['nieuw','verwerkt','verzonden','geleverd','geannuleerd'].map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px', color: A.muted, marginBottom: '16px' }}>
                      {(o.items || []).map((item, i) => (
                        <span key={i}>{item.quantity}× {item.name}{item.size ? ` — ${item.size}` : ''}{item.color ? ` / ${item.color}` : ''} — € {parseFloat(String(item.subtotal)).toFixed(2).replace('.', ',')}</span>
                      ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '12px', borderTop: `1px solid rgba(255,255,255,.06)` }}>
                      {address?.line1 && <span style={{ fontSize: '12px', color: A.muted }}>{address.line1}, {address.postal_code} {address.city}</span>}
                      <span style={{ color: A.gold, fontSize: '16px', fontWeight: 700, marginLeft: 'auto' }}>€ {parseFloat(String(o.total)).toFixed(2).replace('.', ',')}</span>
                    </div>
                  </div>
                );
              })}
              {filteredOrders.length === 0 && (
                <div style={{ textAlign: 'center', padding: '64px', color: A.muted, fontFamily: "'JetBrains Mono',monospace", fontSize: '12px', letterSpacing: '0.1em' }}>
                  Geen bestellingen gevonden.
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {/* ── PRODUCT MODAL ── */}
      {modal && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,.85)', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div style={{ background: A.bg2, border: `1px solid ${A.border}`, width: '100%', maxWidth: '560px', padding: '40px', maxHeight: '90vh', overflowY: 'auto' }}>
            <h3 style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '11px', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '32px', color: A.gold, fontWeight: 400 }}>
              {modal === 'add' ? 'Nieuw product' : 'Product bewerken'}
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Naam */}
              <div>
                <label style={labelStyle}>Naam</label>
                <input style={inputStyle} value={form.name || ''} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Treasureshirt Drop 01 Hoodie" />
              </div>
              {/* Beschrijving */}
              <div>
                <label style={labelStyle}>Beschrijving</label>
                <input style={inputStyle} value={form.description || ''} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="280g premium fleece · 3 exclusieve kleuren" />
              </div>
              {/* Afbeelding URL */}
              <div>
                <label style={labelStyle}>Afbeelding URL</label>
                <input style={inputStyle} value={(form as { imageUrl?: string }).imageUrl || ''} onChange={e => setForm(f => ({ ...f, imageUrl: e.target.value }))} placeholder="https://... of /images/drop01-hero.jpg" />
              </div>
              {/* Prijs + Voorraad */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={labelStyle}>Prijs (€)</label>
                  <input style={inputStyle} type="number" value={form.price || ''} onChange={e => setForm(f => ({ ...f, price: parseFloat(e.target.value) }))} placeholder="89" />
                </div>
                <div>
                  <label style={labelStyle}>Voorraad</label>
                  <input style={inputStyle} type="number" value={(form as { stock?: number }).stock ?? ''} onChange={e => setForm(f => ({ ...f, stock: parseInt(e.target.value) }))} placeholder="50" />
                </div>
              </div>
              {/* Badge */}
              <div>
                <label style={labelStyle}>Badge</label>
                <select style={{ ...inputStyle }} value={form.badge || ''} onChange={e => setForm(f => ({ ...f, badge: e.target.value }))}>
                  {BADGES.map(b => <option key={b} value={b}>{b || '— Geen badge —'}</option>)}
                </select>
              </div>
              {/* Maten */}
              <div>
                <label style={labelStyle}>Maten</label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
                  {SIZES.map(s => {
                    const active = ((form as { sizes?: string[] }).sizes || []).includes(s);
                    return (
                      <button key={s} type="button" onClick={() => setForm(f => ({ ...f, sizes: toggle((f as { sizes?: string[] }).sizes || [], s) }))} style={{ background: active ? A.gold : 'transparent', border: `1px solid ${active ? A.gold : A.border}`, color: active ? A.bg : A.muted, padding: '8px 14px', fontFamily: 'inherit', fontSize: '12px', cursor: 'pointer', fontWeight: active ? 700 : 400 }}>
                        {s}
                      </button>
                    );
                  })}
                </div>
              </div>
              {/* Kleuren */}
              <div>
                <label style={labelStyle}>Kleuren</label>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
                  {COLORS.map(c => {
                    const active = ((form as { colors?: string[] }).colors || []).includes(c);
                    return (
                      <button key={c} type="button" onClick={() => setForm(f => ({ ...f, colors: toggle((f as { colors?: string[] }).colors || [], c) }))} style={{ background: active ? A.gold : 'transparent', border: `1px solid ${active ? A.gold : A.border}`, color: active ? A.bg : A.muted, padding: '8px 14px', fontFamily: 'inherit', fontSize: '12px', cursor: 'pointer', fontWeight: active ? 700 : 400 }}>
                        {c}
                      </button>
                    );
                  })}
                </div>
              </div>
              {/* Type flags */}
              <div>
                <label style={labelStyle}>Type</label>
                <div style={{ display: 'flex', gap: '12px', marginTop: '4px', flexWrap: 'wrap' }}>
                  {[
                    { key: 'isDrop',     label: 'Drop'     },
                    { key: 'isOriginal', label: 'The Original' },
                    { key: 'isArchive',  label: 'Archief'  },
                  ].map(({ key, label }) => {
                    const active = !!(form as Record<string, unknown>)[key];
                    return (
                      <button key={key} type="button" onClick={() => setForm(f => ({ ...f, [key]: !active }))} style={{ background: active ? A.gold : 'transparent', border: `1px solid ${active ? A.gold : A.border}`, color: active ? A.bg : A.muted, padding: '10px 20px', fontFamily: "'JetBrains Mono',monospace", fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer', fontWeight: active ? 700 : 400 }}>
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '32px', paddingTop: '24px', borderTop: `1px solid ${A.border}` }}>
              <button onClick={closeModal} style={{ background: 'transparent', border: `1px solid ${A.border}`, color: A.muted, padding: '12px 24px', fontFamily: 'inherit', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', cursor: 'pointer' }}>Annuleer</button>
              <button onClick={saveProduct} disabled={saving} style={{ background: A.gold, border: 'none', color: A.bg, padding: '12px 32px', fontFamily: 'inherit', fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', cursor: saving ? 'not-allowed' : 'pointer', opacity: saving ? .6 : 1 }}>
                {saving ? 'Opslaan…' : 'Opslaan'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
