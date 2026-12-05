'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { db } from '@/lib/firebase';
import { auth } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

type Tab = 'login' | 'register';

const ADMIN_EMAILS = ['daenen.stan@gmail.com', 'contact@treasureshirt.com'];

const ADMIN_LINKS = [
  { href: '/kassa.html',              label: '🧾 Kassa' },
  { href: '/kassa.html#klant',        label: '📱 Klantscherm (iPad)' },
  { href: '/kassa.html#bestellingen', label: '✂️ Te maken bestellingen' },
  { href: '/admin',                   label: '🛒 Webshopbestellingen (admin)' },
  { href: '/admin#voorraad',          label: '📦 Voorraad (webshop + kassa)' },
];

type KassaDesign = { id: string; name: string; img: string };
type KassaProduct = { id: string; name: string; kind: string; price: number; sizes?: string[]; colors?: string[]; designs?: KassaDesign[]; sizePrices?: Record<string, number>; stock?: Record<string, number> };

function modelImg(img: string, kind: string): string {
  const modelKinds = ['tee', 'hoodie', 'sweater', 'apron'];
  if (img.includes('-model') || !modelKinds.includes(kind)) return `/${img}`;
  return `/${img.replace('.jpg', '-model.jpg')}`;
}

async function importKassaProducts(db: import('firebase/firestore').Firestore) {
  const { writeBatch, doc, getDocs, collection, Timestamp } = await import('firebase/firestore');
  const resp = await fetch('/data/kassa-catalog.json');
  const catalog = await resp.json();

  const kindToCategory: Record<string, string> = { tee: 'T-Shirts', kidtee: 'T-Shirts', hoodie: 'Hoodies', sweater: 'Hoodies', apron: 'Accessoires', tote: 'Accessoires', bear: 'Accessoires' };
  const kindToEmoji: Record<string, string> = { tee: '👕', kidtee: '👕', hoodie: '🧥', sweater: '🧶', apron: '🧑‍🍳', tote: '🛍️', bear: '🐻' };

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
}

function translateError(code: string): string {
  const map: Record<string, string> = {
    'auth/user-not-found':      'Geen account gevonden met dit e-mailadres.',
    'auth/wrong-password':      'Verkeerd wachtwoord.',
    'auth/invalid-credential':  'Verkeerd e-mailadres of wachtwoord.',
    'auth/email-already-in-use':'Dit e-mailadres is al in gebruik.',
    'auth/weak-password':       'Wachtwoord moet minimaal 6 tekens bevatten.',
    'auth/invalid-email':       'Ongeldig e-mailadres.',
    'auth/too-many-requests':   'Te veel pogingen. Probeer later opnieuw.',
  };
  return map[code] || 'Er is iets misgegaan. Probeer opnieuw.';
}

export default function AccountPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [tab, setTab] = useState<Tab>('login');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState('');

  const handleLogin = async () => {
    setLoginError('');
    try {
      await signInWithEmailAndPassword(auth, loginEmail, loginPass);
    } catch (e: unknown) {
      setLoginError(translateError((e as { code: string }).code));
    }
  };

  const handleRegister = async () => {
    setRegError(''); setRegSuccess('');
    if (!regName) { setRegError('Vul je naam in'); return; }
    try {
      const cred = await createUserWithEmailAndPassword(auth, regEmail, regPass);
      await updateProfile(cred.user, { displayName: regName });
    } catch (e: unknown) {
      setRegError(translateError((e as { code: string }).code));
    }
  };

  const handleForgot = async () => {
    if (!loginEmail) { alert('Vul eerst je e-mailadres in.'); return; }
    try {
      await sendPasswordResetEmail(auth, loginEmail);
      alert('Resetlink verstuurd naar ' + loginEmail);
    } catch (e: unknown) {
      alert('Fout: ' + (e instanceof Error ? e.message : ''));
    }
  };

  if (loading) return <div style={{ minHeight: '100vh', paddingTop: '70px' }} />;

  const boxStyle: React.CSSProperties = {
    minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
    padding: '6rem 1.5rem 3rem',
    background: 'radial-gradient(ellipse at center, rgba(201,168,76,.05) 0%, transparent 70%)',
  };

  const innerStyle: React.CSSProperties = {
    width: '100%', maxWidth: '420px',
    border: '1px solid rgba(201,168,76,.2)', background: '#111', padding: '2.5rem',
  };

  const isAdmin = ADMIN_EMAILS.includes((user?.email || '').toLowerCase());

  const linkStyle: React.CSSProperties = {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '1rem 1.25rem', border: '1px solid rgba(201,168,76,.15)',
    color: 'var(--white)', textDecoration: 'none', fontSize: '.82rem', letterSpacing: '.08em',
    transition: 'border-color .2s, background .2s',
  };

  if (user) {
    return (
      <div style={boxStyle}>
        <div style={{ ...innerStyle, maxWidth: isAdmin ? '480px' : '420px' }}>
          <p style={{ textAlign: 'center', fontSize: '1.1rem', letterSpacing: '.35em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '.4rem' }}>Treasureshirt</p>
          <p style={{ textAlign: 'center', fontSize: '.65rem', letterSpacing: '.25em', textTransform: 'uppercase', color: 'var(--gray)', marginBottom: '2rem' }}>Mijn Account</p>
          <p style={{ fontSize: '1.1rem', letterSpacing: '.1em', marginBottom: '.3rem' }}>
            Welkom, {user.displayName || user.email?.split('@')[0]}
          </p>
          <p style={{ fontSize: '.78rem', color: 'var(--gray)', fontStyle: 'italic', marginBottom: '2rem' }}>{user.email}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem', marginBottom: '2rem' }}>
            {isAdmin && ADMIN_LINKS.map(l => (
              <Link key={l.href} href={l.href} style={linkStyle}>
                {l.label} <span style={{ color: 'var(--gold)' }}>→</span>
              </Link>
            ))}
            {isAdmin && (
              <button
                style={{ ...linkStyle, background: 'transparent', border: '1px solid rgba(201,168,76,.3)', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left' }}
                onClick={async () => {
                  if (!confirm('Importeer alle kassa-producten naar de webshop? Bestaande producten worden overschreven.')) return;
                  try {
                    await importKassaProducts(db);
                    alert('Klaar! Alle producten zijn bijgewerkt met afbeeldingen en voorraad.');
                  } catch (e) {
                    alert('Fout: ' + (e instanceof Error ? e.message : String(e)));
                  }
                }}
              >
                🔄 Importeer kassa-producten <span style={{ color: 'var(--gold)' }}>→</span>
              </button>
            )}
            <Link href="/mijn-bestellingen" style={linkStyle}>
              Mijn bestellingen <span style={{ color: 'var(--gold)' }}>→</span>
            </Link>
            <Link href="/shop" style={linkStyle}>
              Verder winkelen <span style={{ color: 'var(--gold)' }}>→</span>
            </Link>
          </div>
          <button
            style={{ width: '100%', padding: '.7rem', background: 'transparent', border: '1px solid rgba(255,255,255,.12)', color: 'var(--gray)', fontFamily: 'inherit', fontSize: '.65rem', letterSpacing: '.25em', textTransform: 'uppercase', cursor: 'pointer' }}
            onClick={() => signOut(auth)}
          >
            Uitloggen
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={boxStyle}>
      <div style={innerStyle}>
        <p style={{ textAlign: 'center', fontSize: '1.1rem', letterSpacing: '.35em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '.4rem' }}>Treasureshirt</p>
        <p style={{ textAlign: 'center', fontSize: '.65rem', letterSpacing: '.25em', textTransform: 'uppercase', color: 'var(--gray)', marginBottom: '2rem' }}>Mijn Account</p>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid rgba(201,168,76,.15)', marginBottom: '2rem' }}>
          {(['login', 'register'] as Tab[]).map(t => (
            <button
              key={t}
              style={{
                flex: 1, background: 'none', border: 'none', fontFamily: 'inherit',
                fontSize: '.68rem', letterSpacing: '.25em', textTransform: 'uppercase',
                padding: '.75rem', cursor: 'pointer', marginBottom: '-1px',
                borderBottom: tab === t ? '2px solid var(--gold)' : '2px solid transparent',
                color: tab === t ? 'var(--gold)' : 'var(--gray)',
              }}
              onClick={() => setTab(t)}
            >
              {t === 'login' ? 'Inloggen' : 'Account aanmaken'}
            </button>
          ))}
        </div>

        {tab === 'login' ? (
          <>
            <div className="form-group">
              <label>E-mail</label>
              <input type="email" value={loginEmail} onChange={e => setLoginEmail(e.target.value)} placeholder="jouw@email.com" autoComplete="email" onKeyDown={e => e.key === 'Enter' && handleLogin()} />
            </div>
            <div className="form-group">
              <label>Wachtwoord</label>
              <input type="password" value={loginPass} onChange={e => setLoginPass(e.target.value)} placeholder="••••••••" autoComplete="current-password" onKeyDown={e => e.key === 'Enter' && handleLogin()} />
            </div>
            <button className="btn btn-filled" style={{ width: '100%', marginTop: '.5rem', textAlign: 'center' }} onClick={handleLogin}>Inloggen</button>
            {loginError && <p style={{ color: '#e74c3c', fontSize: '.78rem', textAlign: 'center', marginTop: '.75rem', fontStyle: 'italic' }}>{loginError}</p>}
            <p style={{ textAlign: 'center', marginTop: '1rem' }}>
              <button onClick={handleForgot} style={{ background: 'none', border: 'none', color: 'var(--gray)', fontSize: '.72rem', fontStyle: 'italic', cursor: 'pointer', fontFamily: 'inherit' }}>
                Wachtwoord vergeten?
              </button>
            </p>
          </>
        ) : (
          <>
            <div className="form-group">
              <label>Voornaam</label>
              <input type="text" value={regName} onChange={e => setRegName(e.target.value)} placeholder="Jouw naam" autoComplete="given-name" />
            </div>
            <div className="form-group">
              <label>E-mail</label>
              <input type="email" value={regEmail} onChange={e => setRegEmail(e.target.value)} placeholder="jouw@email.com" autoComplete="email" />
            </div>
            <div className="form-group">
              <label>Wachtwoord</label>
              <input type="password" value={regPass} onChange={e => setRegPass(e.target.value)} placeholder="Minimaal 6 tekens" autoComplete="new-password" />
            </div>
            <button className="btn btn-filled" style={{ width: '100%', marginTop: '.5rem', textAlign: 'center' }} onClick={handleRegister}>Account aanmaken</button>
            {regError && <p style={{ color: '#e74c3c', fontSize: '.78rem', textAlign: 'center', marginTop: '.75rem', fontStyle: 'italic' }}>{regError}</p>}
            {regSuccess && <p style={{ color: '#27ae60', fontSize: '.78rem', textAlign: 'center', marginTop: '.75rem', fontStyle: 'italic' }}>{regSuccess}</p>}
          </>
        )}
      </div>
    </div>
  );
}
