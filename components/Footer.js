// frontend/components/Footer.js
import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid #1a1a1f',
      marginTop: '3rem',
      padding: '1.5rem 1rem',
      textAlign: 'center',
      fontSize: 12,
      color: '#444'
    }}>
      <div style={{ marginBottom: '0.5rem' }}>
        <Link href="/disclaimer" style={{ color: '#555', marginRight: '1rem' }}>Disclaimer</Link>
        <Link href="/terms" style={{ color: '#555', marginRight: '1rem' }}>Termini di utilizzo</Link>
        <Link href="/privacy" style={{ color: '#555', marginRight: '1rem' }}>Privacy Policy</Link>
       <Link href="/cookies" style={{ color: '#a78bfa', marginRight: '1rem'  }}>Cookies</link>
        <Link href="/diventa-creator" style={{ color: '#a78bfa' }}>Diventa Creator</Link>
     
      </div>
      <p style={{ margin: 0 }}>© {new Date().getFullYear()} Cam2Me — Tutti i diritti riservati</p>
    </footer>
  );
}
