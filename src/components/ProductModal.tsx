'use client';

import { useState, useEffect } from 'react';
import { useCart } from '@/contexts/CartContext';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  badge?: string;
  emoji?: string;
  imageUrl?: string;
  imagesByColor?: Record<string, string>;
  colors?: string[];
  sizes?: string[];
  stockPerSize?: Record<string, number>;
  category?: string;
  stock?: number;
  isDrop?: boolean;
  isOriginal?: boolean;
  isArchive?: boolean;
  createdAt?: { seconds: number };
}

const ALL_COLORS = ['zwart', 'navy', 'groen', 'rood'];
const KIDS_TYPES = ['-kids-', '-kidshoodie-', '-kidstrui-'];

const COLOR_SWATCH: Record<string, string> = {
  zwart: '#1a1a1a',
  navy: '#1b2a4a',
  groen: '#2d5a3d',
  rood: '#c0392b',
  wit: '#f0f0f0',
  grijs: '#8a8a8a',
};

function deriveColorImages(imageUrl: string): Record<string, string> | null {
  const isKids = KIDS_TYPES.some(t => imageUrl.includes(t));
  const palette = isKids ? ['zwart', 'navy', 'groen'] : ALL_COLORS;
  for (const c of ALL_COLORS) {
    if (imageUrl.includes(`-${c}-`)) {
      const out: Record<string, string> = {};
      palette.forEach(col => { out[col] = imageUrl.replace(`-${c}-`, `-${col}-`); });
      return out;
    }
  }
  return null;
}

interface Props {
  product: Product | null;
  onClose: () => void;
}

export default function ProductModal({ product: p, onClose }: Props) {
  const { add } = useCart();
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  useEffect(() => { setSelectedColor(null); setSelectedSize(null); setSizeError(false); }, [p?.id]);

  if (!p) return null;

  const imagesByColor: Record<string, string> = p.imagesByColor || (p.imageUrl ? deriveColorImages(p.imageUrl) || {} : {});
  const colorKeys = p.colors || Object.keys(imagesByColor);
  const activeColor = selectedColor || colorKeys[0] || null;
  const displayImage = (activeColor && imagesByColor[activeColor]) || p.imageUrl;

  const sizes = p.sizes || [];

  const handleAdd = () => {
    if (sizes.length && !selectedSize) { setSizeError(true); return; }
    add({
      id: p.id,
      name: p.name + (activeColor ? ` (${activeColor})` : ''),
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
          style={displayImage ? {
            backgroundImage: `url('${displayImage}')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            fontSize: 0,
          } : undefined}
        >
          {p.badge && <span className="product-badge">{p.badge}</span>}
          {!displayImage && (p.emoji || '👕')}
        </div>

        <div className="pdetail-info">
          <h2 className="pdetail-name">{p.name}</h2>
          <p className="pdetail-desc">{p.description}</p>
          <p className="pdetail-price">€ {p.price}</p>

          {colorKeys.length > 1 && (
            <div style={{ marginBottom: '1rem' }}>
              <p className="pdetail-size-label">Kleur: <strong style={{ textTransform: 'capitalize' }}>{activeColor}</strong></p>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {colorKeys.map(col => (
                  <button
                    key={col}
                    onClick={() => setSelectedColor(col)}
                    title={col}
                    style={{
                      width: 32, height: 32, borderRadius: '50%',
                      background: COLOR_SWATCH[col] || '#ccc',
                      border: activeColor === col ? '3px solid #333' : '3px solid transparent',
                      outline: activeColor === col ? '2px solid #333' : '2px solid #ccc',
                      cursor: 'pointer', padding: 0,
                    }}
                  />
                ))}
              </div>
            </div>
          )}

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
