'use client';

import { useState } from 'react';
import { useCart } from '@/contexts/CartContext';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  badge?: string;
  emoji?: string;
  imageUrl?: string;
  sizes?: string[];
  stockPerSize?: Record<string, number>;
  category?: string;
  stock?: number;
}

interface Props {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product: p, onClose }: Props) {
  const { add } = useCart();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);

  if (!p) return null;

  const sizes = p.sizes || [];

  const handleAdd = () => {
    if (sizes.length && !selectedSize) { setSizeError(true); return; }
    add({
      id: p.id,
      name: p.name,
      price: parseFloat(String(p.price)),
      description: p.description,
      emoji: p.emoji || '👕',
      size: selectedSize || '',
    });
    setSelectedSize(null);
    setSizeError(false);
    onClose();
  };

  return (
    <div
      className="pdetail-overlay open"
      onClick={e => { if (e.target === e.currentTarget) { setSelectedSize(null); setSizeError(false); onClose(); } }}
    >
      <div className="pdetail-modal">
        <button
          className="pdetail-close"
          onClick={() => { setSelectedSize(null); setSizeError(false); onClose(); }}
        >✕</button>

        <div
          className="pdetail-image"
          style={p.imageUrl ? {
            backgroundImage: `url('${p.imageUrl}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            fontSize: 0,
          } : undefined}
        >
          {p.badge && <span className="product-badge">{p.badge}</span>}
          {!p.imageUrl && (p.emoji || '👕')}
        </div>

        <div className="pdetail-info">
          <h2 className="pdetail-name">{p.name}</h2>
          <p className="pdetail-desc">{p.description}</p>
          <p className="pdetail-price">€ {p.price}</p>

          {sizes.length > 0 && (
            <div>
              <p className="pdetail-size-label">Selecteer je maat</p>
              <div className="pdetail-size-grid">
                {sizes.map(s => {
                  const stock = p.stockPerSize?.[s];
                  const soldOut = stock !== undefined && stock <= 0;
                  return (
                    <button
                      key={s}
                      className={`pdetail-size-btn${selectedSize === s ? ' active' : ''}${soldOut ? ' sold-out' : ''}`}
                      disabled={soldOut}
                      onClick={() => { setSelectedSize(s); setSizeError(false); }}
                    >
                      {s}
                      {stock !== undefined && (
                        <span className="pdetail-size-stock">
                          {stock > 0 ? `${stock} stuks` : 'uitverkocht'}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {sizeError && <p className="pdetail-hint show">Selecteer eerst een maat</p>}

          <button className="pdetail-btn" onClick={handleAdd}>
            + Toevoegen aan winkelwagen
          </button>
        </div>
      </div>
    </div>
  );
}
