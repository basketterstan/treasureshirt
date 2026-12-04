'use client';

import { useCart } from '@/contexts/CartContext';

export default function CartDrawer() {
  const { items, isOpen, close, remove, updateQty, total, checkout, checkoutLoading, toast } = useCart();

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

          <div className="cart-footer">
            <div className="cart-total-row">
              <span className="cart-total-label">Totaal</span>
              <span className="cart-total-amount">€ {total.toFixed(2).replace('.', ',')}</span>
            </div>
            <button
              className="btn-checkout"
              disabled={items.length === 0 || checkoutLoading}
              onClick={checkout}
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
