import Head from 'next/head';
import Link from 'next/link';
import Navbar from '../components/Navbar';

export default function Terms() {
  return (
    <div>
      <Head>
        <title>Termini di utilizzo — Cam2Me</title>
        <meta name="description" content="Termini e condizioni di utilizzo della piattaforma Cam2Me." />
      </Head>
      <Navbar />
      <div className="container" style={{ maxWidth: 760, padding: '2rem 1rem' }}>
        <h1 style={{ fontSize: 26, marginBottom: 4 }}>Termini di utilizzo</h1>
        <p style={{ color: '#888', fontSize: 13, marginBottom: '2rem' }}>
          Ultimo aggiornamento: dicembre 2026
        </p>

        <section style={{ marginBottom: '2rem', padding: '1rem 1.25rem', background: '#1a0a0b', border: '1px solid #c62828', borderRadius: 8 }}>
          <strong style={{ color: '#e53935' }}>⚠️ questa piattaforma è per tutti gli over 16+ MA una parte è riservata ai +18 Vietato ai minori di 18 anni</strong>
          <p style={{ margin: '6px 0 0', fontSize: 13, color: '#aaa' }}>
            L'accesso e l'utilizzo della sezione adulti di Cam2Me è riservato esclusivamente a persone maggiorenni (18 anni compiuti).
            Accedendo alla sezione dichiari di avere almeno 18 anni. se non sei maggiorenne e dichiari il falso la piattaforma non si ritiene responsabile. 
          </p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>1. Accettazione dei termini</h2>
          <p>
            Utilizzando Cam2Me accetti integralmente i presenti Termini di utilizzo. Se non li accetti,
            ti invitiamo a non utilizzare la piattaforma. Ci riserviamo il diritto di modificarli
            in qualsiasi momento; le modifiche sostanziali saranno comunicate agli utenti registrati.
          </p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>2. Il servizio</h2>
          <p>
            Cam2Me è una piattaforma di live streaming che permette agli utenti di trasmettere
            contenuti in diretta e interagire tramite chat. La piattaforma mette a disposizione
            un sistema di token virtuali per supportare i creator tramite tip. Ai minori di 18 anni è vietato acquistare token
          </p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>3. Registrazione e account</h2>
          <p>Per utilizzare Cam2Me devi:</p>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: 2 }}>
            <li>Avere almeno 16 anni</li>
            <li>Fornire dati veritieri in fase di registrazione</li>
            <li>Mantenere riservate le credenziali di accesso</li>
            <li>Essere responsabile di tutte le attività svolte con il tuo account</li>
              <li> Non donare token ai minori di 18 anni </li>
          </ul>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>4. Comportamenti vietati</h2>
          <p>È vietato trasmettere o pubblicare contenuti che:</p>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: 2 }}>
            <li>Siano illegali secondo la legge italiana o europea</li>
            <li>Contengano violenza, odio, discriminazione o molestie verso altri utenti</li>
            <li>Violino diritti d'autore o altri diritti di proprietà intellettuale</li>
            <li>Costituiscano spam, phishing o truffe</li>
            <li>Coinvolgano minori di 16 anni senza il loro consenso</li>
            <li>Siano finalizzati a danneggiare la piattaforma o altri utenti</li>
              <li> atti che si possano definire bullismo fisico o verbale </li>
          </ul>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>5. Token virtuali</h2>
          <ul style={{ paddingLeft: '1.5rem', lineHeight: 2 }}>
            <li>I token Cam2Me sono valuta virtuale interna alla piattaforma</li>
            <li>Non hanno valore legale e non sono convertibili in denaro reale</li>
            <li>Gli acquisti di token non sono rimborsabili</li>
            <li>In caso di ban dell'account i token non vengono rimborsati</li>
            <li>Cam2Me si riserva il diritto di modificare i prezzi e le condizioni dei token</li>
          </ul>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>6. Responsabilità dei broadcaster</h2>
          <p>
            Chi trasmette contenuti su Cam2Me è l'unico responsabile di ciò che viene mostrato
            durante le proprie live. Cam2Me non esercita controllo preventivo sui contenuti
            trasmessi e declina ogni responsabilità per i contenuti degli utenti.
          </p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>7. Moderazione e sospensione</h2>
          <p>
            Cam2Me si riserva il diritto di sospendere o bannare permanentemente qualsiasi account
            che violi i presenti Termini, senza preavviso e senza obbligo di rimborso dei token
            eventualmente presenti nel saldo. Le segnalazioni degli utenti vengono valutate
            dal team di moderazione.
          </p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>8. Limitazione di responsabilità</h2>
          <p>
            Cam2Me fornisce il servizio "così com'è" senza garanzie di continuità o assenza
            di errori. Non siamo responsabili per danni diretti o indiretti derivanti dall'utilizzo
            della piattaforma, dai contenuti trasmessi dagli utenti o da interruzioni del servizio.
          </p>
        </section>

        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>9. Proprietà intellettuale</h2>
          <p>
            Il marchio, il logo e il codice di Cam2Me sono di proprietà esclusiva della piattaforma.
            Trasmettendo contenuti su Cam2Me concedi a Cam2Me una licenza non esclusiva per
            mostrare tali contenuti agli utenti della piattaforma.
          </p>
        </section>

        <section style={{ marginBottom: '3rem' }}>
          <h2 style={{ fontSize: 18, color: '#a78bfa' }}>10. Legge applicabile</h2>
          <p>
            I presenti Termini sono regolati dalla legge italiana. Per qualsiasi controversia
            è competente il foro del luogo di residenza del consumatore, ai sensi del
            Codice del Consumo (D.Lgs. 206/2005).
          </p>
          <p style={{ marginTop: '0.75rem' }}>
            Per contatti: <a href="mailto:cam2meinfo@proton.me" style={{ color: '#a78bfa' }}>contatti</a>
          </p>
        </section>

        <p style={{ color: '#555', fontSize: 13 }}>
          <Link href="/" style={{ color: '#a78bfa' }}>← Torna alla home</Link>
        </p>
      </div>
    </div>
  );
}
