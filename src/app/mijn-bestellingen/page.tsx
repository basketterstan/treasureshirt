'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { collection, query, where, orderBy, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import Link from 'next/link';

interface Order {
  id: string;
  orderNumber?: string;
  createdAt?: { toDate: () => Date };
  status?: string;
  items?: { name: string; quantity: number; subtotal: string | number }[];
  total?: string | number;
  shippingAddress?: { line1?: string; postal_code?: string; city?: string };
}

export default function OrdersPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (loading) return;
    if (!user) { router.push('/account'); return; }
    loadOrders(user.uid);
  }, [user, loading]);

  async function loadOrders(uid: string) {
    try {
      const q = query(collection(db, 'orders'), where('userId', '==', uid), orderBy('createdAt', 'desc'));
      const snap = await getDocs(q);
      setOrders(snap.docs.map(d => ({ id: d.id, ...d.data() } as Order)));
    } catch {
      setError('Kon bestellingen niet laden. Probeer later opnieuw.');
    } finally {
      setFetching(false);
    }
  }

  const statusColor = (s?: string) => {
    const map: Record<string, string> = { 'betaald': '#27ae60', 'verzonden': '#2980b9', 'geleverd': '#27ae60', 'geannuleerd': '#e74c3c' };
    return map[(s || '').toLowerCase()] || 'var(--gold)';
  };

  if (loading || fetching) {
    return <div style={{ minHeight: '100vh', paddingTop: '70px' }} />;
  }

  return (
    <section style={{ paddingTop: '8rem' }}>
      <p className="section-label">Mijn Account</p>
      <h1 className="section-title">Mijn <em>Bestellingen</em></h1>
      <div className="divider" />

      {error && <p style={{ color: '#e74c3c', fontStyle: 'italic' }}>{error}</p>}

      {orders.length === 0 ? (
        <p style={{ color: 'var(--gray)', fontStyle: 'italic' }}>
          Je hebt nog geen bestellingen geplaatst.<br /><br />
          <Link href="/shop" style={{ color: 'var(--gold)' }}>Bekijk onze collectie →</Link>
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '700px' }}>
          {orders.map(o => {
            const date = o.createdAt?.toDate
              ? o.createdAt.toDate().toLocaleDateString('nl-BE', { day: '2-digit', month: 'long', year: 'numeric' })
              : '—';
            const address = o.shippingAddress;
            const addressStr = address?.line1 ? `${address.line1}, ${address.postal_code} ${address.city}` : '';

            return (
              <div key={o.id} style={{ background: 'var(--dark-gray)', border: '1px solid rgba(201,168,76,.15)', padding: '1.5rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '.5rem' }}>
                  <span style={{ fontSize: '.8rem', letterSpacing: '.15em', color: 'var(--gold)' }}>
                    # {o.orderNumber || o.id.slice(-8).toUpperCase()}
                  </span>
                  <span style={{ fontSize: '.75rem', color: 'var(--gray)', fontStyle: 'italic' }}>{date}</span>
                  <span style={{ fontSize: '.65rem', letterSpacing: '.2em', textTransform: 'uppercase', color: statusColor(o.status), border: `1px solid ${statusColor(o.status)}`, padding: '.2rem .6rem' }}>
                    {o.status || 'Nieuw'}
                  </span>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem', marginBottom: '1rem' }}>
                  {(o.items || []).map((item, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '.85rem', color: 'var(--gray)' }}>
                      <span>{item.name}</span>
                      <span>× {item.quantity}</span>
                      <span style={{ color: 'var(--white)' }}>€ {parseFloat(String(item.subtotal)).toFixed(2).replace('.', ',')}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,.06)' }}>
                  <span style={{ fontSize: '.75rem', color: 'var(--gray)', fontStyle: 'italic' }}>{addressStr}</span>
                  <span style={{ color: 'var(--gold)', fontSize: '1rem' }}>
                    Totaal: <strong>€ {parseFloat(String(o.total)).toFixed(2).replace('.', ',')}</strong>
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
