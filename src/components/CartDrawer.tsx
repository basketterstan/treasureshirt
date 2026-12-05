'use client';

import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';
import type { CheckoutData } from '@/contexts/CartContext';

const LEVERINGEN = [
  { id: 'afhalen-kerstmarkt', label: '🎄 Afhalen kerstmarkt Landen', sub: '11–13 december, gratis', extra: 0 },
  { id: 'verzending',         label: '📦 Verzending België',          sub: '+ € 7,00',              extra: 7 },
  { id: 'verzending-nl',      label: '🚚 Verzending Nederland',       sub: '+ € 14,99',             extra: 14.99 },
];

const inp: React.CSSProperties = {
  width: '100%', background: 'var(--bg2)', border: '1px solid rgba(0,0,0,.12)',
  color: 'var(--text)', fontFamily: 'inherit', fontSize: '.85rem',
  padding: '.55rem .75rem', outline: 'none', borderRadius: '4px', boxSizing: 'border-box',
};
const lbl: React.CSSProperties = {
  display: 'block', fontSize: '.7rem', letterSpacing: '.08em',
  color: 'var(--muted)', marginBottom: '.3rem', textTransform: 'uppercase',
};

export default function CartDrawer() {
  const { items, isOpen, close, remove, updateQty, total, checkout, checkoutLoading, toast } = useCart();

  const [form, setForm] = useState<CheckoutData>({
    naam: '', email: '', telefoon: '', levering: 'afhalen-kerstmarkt', adres: '', opmerking: '',
  });

  const set = (k: keyof CheckoutData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const needsAdres = form.levering === 'verzending' || form.levering === 'verzending-nl';
  const selectedLev = LEVERINGEN.find(l => l.id === form.levering)!;
  const grandTotal = total + selectedLev.extra;

  return (
    <>
      <div className={`cart-overlay${isOpen ? ' open' : ''}`} onClick={e => { if (e.target === e.currentTarget) close(); }}>
        <div className="cart-drawer">
          <div className="cart-header">
            <h3>Winkelwagen</h3>
            <button className="cart-close" onClick={close}>✕</button>
          </div>

          <div className="cart-items">
            {items.length === 0 ? (
              <p className="cart-empty">Je winkelwagen is leeg.</p>
            ) : (
              items.map(item => (
                <div className="cart-item" key={item.cartKey}>
                  <div className="cart-item-emoji">{item.emoji}</div>
                  <div className="cart-item-info">
                    <p className="cart-item-name">
                      {item.name}
                      {item.size && <span className="cart-item-size">{item.size}</span>}
                    </p>
                    <p className="cart-item-price">€ {item.price}</p>
                  </div>
                  <div className="cart-item-controls">
                    <button className="qty-btn" onClick={() => updateQty(item.cartKey, item.quantity - 1)}>−</button>
                    <span className="qty-num">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => updateQty(item.cartKey, item.quantity + 1)}>+</button>
                    <button className="remove-btn" onClick={() => remove(item.cartKey)}>✕</button>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="cart-checkout-form">
              {/* Levering */}
              <p style={{ fontSize: '.7rem', letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '.5rem' }}>Levering</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '.4rem', marginBottom: '1rem' }}>
                {LEVERINGEN.map(l => (
                  <label key={l.id} style={{ display: 'flex', alignItems: 'center', gap: '.6rem', padding: '.55rem .75rem', border: `1px solid ${form.levering === l.id ? 'var(--accent)' : 'rgba(0,0,0,.12)'}`, borderRadius: '4px', cursor: 'pointer', background: form.levering === l.id ? 'rgba(201,75,45,.06)' : 'var(--bg2)' }}>
                    <input type="radio" name="levering" value={l.id} checked={form.levering === l.id} onChange={set('levering')} style={{ accentColor: 'var(--accent)' }} />
                    <span style={{ flex: 1, fontSize: '.82rem' }}>{l.label}</span>
                    <span style={{ fontSize: '.75rem', color: 'var(--muted)' }}>{l.sub}</span>
                  </label>
                ))}
              </div>

              {needsAdres && (
                <div style={{ marginBottom: '.75rem' }}>
                  <label style={lbl}>Adres (straat + nr, postcode, gemeente)</label>
                  <input style={inp} value={form.adres} onChange={set('adres')} placeholder="Kerststraat 1, 3400 Landen" />
                </div>
              )}

              {/* Contact */}
              <p style={{ fontSize: '.7rem', letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '.5rem', marginTop: '.25rem' }}>Contactgegevens</p>
              <div style={{ display: 'grid', gap: '.6rem', marginBottom: '.75rem' }}>
                <div>
                  <label style={lbl}>Naam</label>
                  <input style={inp} value={form.naam} onChange={set('naam')} placeholder="Jan Peeters" autoComplete="name" />
                </div>
                <div>
                  <label style={lbl}>E-mail</label>
                  <input style={inp} type="email" value={form.email} onChange={set('email')} placeholder="jan@example.com" autoComplete="email" />
                </div>
                <div>
                  <label style={lbl}>Telefoon</label>
                  <input style={inp} type="tel" value={form.telefoon} onChange={set('telefoon')} placeholder="0470 00 00 00" autoComplete="tel" />
                </div>
                <div>
                  <label style={lbl}>Opmerking (optioneel)</label>
                  <textarea style={{ ...inp, resize: 'none', height: '56px' }} value={form.opmerking} onChange={set('opmerking')} placeholder="Bijzonderheden..." />
                </div>
              </div>
            </div>
          )}

          <div className="cart-footer">
            <div className="cart-total-row">
              <span className="cart-total-label">Totaal{needsAdres ? ' incl. verzending' : ''}</span>
              <span className="cart-total-amount">€ {grandTotal.toFixed(2).replace('.', ',')}</span>
            </div>
            <button
              className="btn-checkout"
              disabled={items.length === 0 || checkoutLoading}
              onClick={() => checkout(form)}
            >
              {checkoutLoading ? 'Laden...' : 'Afrekenen met Stripe'}
            </button>
          </div>
        </div>
      </div>

      <div className={`cart-toast${toast ? ' show' : ''}`}>{toast}</div>
    </>
  );
}
