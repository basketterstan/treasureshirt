'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';

type Tab = 'login' | 'register';

const ADMIN_EMAILS = ['daenen.stan@gmail.com', 'contact@treasureshirt.com'];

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
    color: '#F2F0EB', textDecoration: 'none', fontSize: '.82rem', letterSpacing: '.08em',
    transition: 'border-color .2s, background .2s',
  };

  if (user) {
    return (
      <div style={boxStyle}>
        <div style={{ ...innerStyle, maxWidth: isAdmin ? '480px' : '420px' }}>
          <p style={{ textAlign: 'center', fontSize: '1.1rem', letterSpacing: '.35em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: '.4rem' }}>Treasureshirt</p>
          <p style={{ textAlign: 'center', fontSize: '.65rem', letterSpacing: '.25em', textTransform: 'uppercase', color: '#8A8680', marginBottom: '2rem' }}>Mijn Account</p>
          <p style={{ fontSize: '1.1rem', letterSpacing: '.1em', marginBottom: '.3rem', color: '#F2F0EB' }}>
            Welkom, {user.displayName || user.email?.split('@')[0]}
          </p>
          <p style={{ fontSize: '.78rem', color: '#8A8680', fontStyle: 'italic', marginBottom: '2rem' }}>{user.email}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '.75rem', marginBottom: '2rem' }}>
            {isAdmin && (
              <Link href="/admin" style={{ ...linkStyle, border: '1px solid rgba(201,168,76,.4)', background: 'rgba(201,168,76,.06)' }}>
                <span>Admin Dashboard</span>
                <span style={{ color: 'var(--gold)' }}>→</span>
              </Link>
            )}
            <Link href="/mijn-bestellingen" style={linkStyle}>
              Mijn bestellingen <span style={{ color: 'var(--gold)' }}>→</span>
            </Link>
            <Link href="/shop" style={linkStyle}>
              Verder winkelen <span style={{ color: 'var(--gold)' }}>→</span>
            </Link>
          </div>
          <button
            style={{ width: '100%', padding: '.7rem', background: 'transparent', border: '1px solid rgba(255,255,255,.12)', color: '#8A8680', fontFamily: 'inherit', fontSize: '.65rem', letterSpacing: '.25em', textTransform: 'uppercase', cursor: 'pointer' }}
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
        <p style={{ textAlign: 'center', fontSize: '.65rem', letterSpacing: '.25em', textTransform: 'uppercase', color: '#8A8680', marginBottom: '2rem' }}>Mijn Account</p>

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
                color: tab === t ? 'var(--gold)' : '#8A8680',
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
              <button onClick={handleForgot} style={{ background: 'none', border: 'none', color: '#8A8680', fontSize: '.72rem', fontStyle: 'italic', cursor: 'pointer', fontFamily: 'inherit' }}>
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
