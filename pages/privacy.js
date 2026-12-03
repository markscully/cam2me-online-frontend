import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';

export default function Privacy() {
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
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>1. Titolare del trattamento</h2>
          <p>
            Il titolare del trattamento dei dati personali è <strong>Cam2Me</strong>, raggiungibile all'indirizzo
            email <a href="mailto:yasha.man@gmail.com" style={{ color: '#a78bfa' }}>email</a>.
          </p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>2. Dati raccolti</h2>
          <p>Raccogliamo i seguenti dati personali:</p>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: 2 }}>
            <li><strong>Dati di registrazione:</strong> nome utente, indirizzo email, password (cifrata)</li>
            <li><strong>Dati di utilizzo:</strong> stream effettuati, messaggi in chat, transazioni token</li>
            <li><strong>Dati di pagamento:</strong> gestiti da Stripe Inc. — non conserviamo dati di carta</li>
            <li><strong>Dati tecnici:</strong> indirizzo IP, tipo di browser, pagine visitate</li>
          </ul>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>3. Finalità del trattamento</h2>
          <p>I dati vengono trattati per:</p>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: 2 }}>
            <li>Fornire e gestire il servizio di live streaming</li>
            <li>Gestire l'account utente e l'autenticazione</li>
            <li>Elaborare acquisti di token e pagamenti</li>
            <li>Garantire la sicurezza della piattaforma e prevenire abusi</li>
            <li>Rispettare obblighi di legge</li>
          </ul>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>4. Base giuridica</h2>
          <p>
            Il trattamento si basa sul contratto (esecuzione del servizio richiesto), sul consenso
            dell'utente dove applicabile, e sugli obblighi di legge ai sensi del GDPR (Regolamento UE 2016/679).
          </p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>5. Conservazione dei dati</h2>
          <p>
            I dati personali vengono conservati per il tempo strettamente necessario alle finalità indicate.
            I dati dell'account vengono eliminati entro 30 giorni dalla richiesta di cancellazione.
            I dati di transazione possono essere conservati fino a 10 anni per obblighi fiscali.
          </p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>6. Terze parti</h2>
          <p>Utilizziamo i seguenti servizi terzi che possono trattare dati personali:</p>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: 2 }}>
            <li><strong>Stripe</strong> — gestione pagamenti (<a href="https://stripe.com/privacy" target="_blank" rel="noreferrer" style={{ color: '#a78bfa' }}>privacy policy</a>)</li>
            <li><strong>LiveKit</strong> — infrastruttura streaming WebRTC (<a href="https://livekit.io/privacy" target="_blank" rel="noreferrer" style={{ color: '#a78bfa' }}>privacy policy</a>)</li>
            <li><strong>Supabase</strong> — database (<a href="https://supabase.com/privacy" target="_blank" rel="noreferrer" style={{ color: '#a78bfa' }}>privacy policy</a>)</li>
            <li><strong>Vercel</strong> — hosting frontend (<a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noreferrer" style={{ color: '#a78bfa' }}>privacy policy</a>)</li>
          </ul>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>7. Diritti dell'utente</h2>
          <p>Ai sensi del GDPR hai il diritto di:</p>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: 2 }}>
            <li>Accedere ai tuoi dati personali</li>
            <li>Rettificare dati inesatti</li>
            <li>Richiedere la cancellazione dell'account e dei dati</li>
            <li>Opporti al trattamento o richiederne la limitazione</li>
            <li>Portabilità dei dati</li>
            <li>Proporre reclamo al Garante per la protezione dei dati personali</li>
          </ul>
          <p style={{ marginTop: '0.75rem' }}>
            Per esercitare questi diritti scrivi a{' '}
            <a href="mailto:info@cam2me.online" style={{ color: '#a78bfa' }}>info@cam2me.online</a>.
          </p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>8. Cookie</h2>
          <p>
            Cam2Me non utilizza cookie di profilazione o di tracciamento. Vengono utilizzati esclusivamente
            cookie tecnici necessari al funzionamento del servizio (autenticazione tramite token JWT
            conservato in localStorage).
          </p>
        </section>

        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>9. Modifiche</h2>
          <p>
            Ci riserviamo il diritto di modificare questa Privacy Policy. Le modifiche sostanziali
            saranno comunicate agli utenti registrati via email o tramite avviso sulla piattaforma.
          </p>
        </section>

        <p style={{ color: '#555', fontSize: 13 }}>
          <Link href="/" style={{ color: '#a78bfa' }}>← Torna alla home</Link>
        </p>
      </div>
    </div>
  );
}
