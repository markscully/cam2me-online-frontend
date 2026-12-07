// frontend/components/CookieBanner.js
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem('cookie_consent', 'all');
    setVisible(false);
  }

  function acceptTechnical() {
    localStorage.setItem('cookie_consent', 'technical');
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      zIndex: 9999,
      background: '#0e0e13',
      borderTop: '1px solid #2a2a3f',
      padding: '1rem 1.5rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: '1rem',
      flexWrap: 'wrap'
    }}>
      <p style={{ fontSize: 13, color: '#aaa', margin: 0, flex: 1, minWidth: 220 }}>
        Questo sito usa cookie tecnici necessari al funzionamento e, con il tuo consenso, cookie analitici.
        Leggi la nostra{' '}
        <Link href="/cookies" style={{ color: '#a78bfa' }}>Cookie Policy</Link>.
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', flexShrink: 0 }}>
        <button
          onClick={acceptTechnical}
          style={{
            padding: '8px 16px',
            fontSize: 13,
            background: 'transparent',
            border: '1px solid #444',
            color: '#aaa',
            borderRadius: 6,
            cursor: 'pointer'
          }}
        >
          Solo tecnici
        </button>
        <button
          onClick={accept}
          style={{
            padding: '8px 16px',
            fontSize: 13,
            background: '#6a3de8',
            border: 'none',
            color: '#fff',
            borderRadius: 6,
            cursor: 'pointer',
            fontWeight: 600
          }}
        >
          Accetta tutti
        </button>
      </div>
    </div>
  );
}
