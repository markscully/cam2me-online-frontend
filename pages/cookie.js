import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';

export default function Cookies() {
  return (
    <div>
      <Head>
        <title>Privacy Policy — Cam2Me</title>
        <meta name="description" content="Informativa sulla privacy e trattamento dei dati personali di Cam2Me." />
      </Head>
      <Navbar />
      <div className="container" style={{ maxWidth: 760, padding: '2rem 1rem' }}>
        <h1 style={{ fontSize: 26, marginBottom: 4 }}>Privacy Policy</h1>
        <p style={{ color: '#888', fontSize: 13, marginBottom: '2rem' }}>
          Ultimo aggiornamento: dicembre 2026
        </p>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>Cookie</h2>
          <p>
            Cam2Me non utilizza cookie di profilazione o di tracciamento. Vengono utilizzati esclusivamente
            cookie tecnici necessari al funzionamento del servizio (autenticazione tramite token JWT
            conservato in localStorage).
          </p>
        </section>


        <p style={{ color: '#555', fontSize: 13 }}>
          <Link href="/" style={{ color: '#a78bfa' }}>← Torna alla home</Link>
        </p>
      </div>
    </div>
  );
}
