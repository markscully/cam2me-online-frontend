import Navbar from '../components/Navbar';
import Link from 'next/link';

export default function cookies() {
  return (
    <div>
      <Navbar />
      <div className="form-box" style={{ maxWidth: 700, textAlign: 'left' }}>
        <h2 style={{ marginBottom: '0.5rem' }}>Disclaimer</h2>
        <p style={{ fontSize: 12, color: '#666', marginBottom: '1.5rem' }}>
          Ultimo aggiornamento: {new Date().toLocaleDateString('it-IT')}
        </p>

      
      
        <section style={{ marginBottom: '1.5rem' }}>
          <h3 style={{ fontSize: 15, marginBottom: '0.5rem', color: '#a78bfa' }}>i nostri Cookies</h3>
          <p style={{ fontSize: 14, color: '#aaa', lineHeight: 1.7 }}>
Cam2Me non utilizza cookie di profilazione o di tracciamento. Vengono utilizzati esclusivamente cookie tecnici necessari al funzionamento del servizio (autenticazione tramite token JWT conservato in localStorage)



          
          </p>
        </section>

       

        <div style={{ marginTop: '2rem', paddingTop: '1rem', borderTop: '1px solid #2a2a2f' }}>
          <Link href="/" style={{ color: '#a78bfa', fontSize: 13 }}>← Torna alla home</Link>
        </div>
      </div>
    </div>
  );
}
