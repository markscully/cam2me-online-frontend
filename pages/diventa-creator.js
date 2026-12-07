// frontend/pages/diventa-creator.js
import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';

const API = process.env.NEXT_PUBLIC_API_URL;

function getToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
}

export default function DiventaCreator() {
  const { user, loading } = useAuth();
  const router = useRouter();

  const [existing, setExisting] = useState(null);
  const [form, setForm] = useState({
    full_name: '',
    birth_date: '',
    fiscal_code: '',
    document_number: '',
    iban: '',
    accepted_terms: false
  });
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!loading && !user) router.push('/login');
  }, [user, loading]);

  useEffect(() => {
    if (!user) return;
    const tok = getToken();
    fetch(`${API}/api/creator`, { headers: { Authorization: `Bearer ${tok}` } })
      .then(r => r.json())
      .then(data => {
        if (data) {
          setExisting(data);
          setForm({
            full_name: data.full_name || '',
            birth_date: data.birth_date ? data.birth_date.split('T')[0] : '',
            fiscal_code: data.fiscal_code || '',
            document_number: data.document_number || '',
            iban: data.iban || '',
            accepted_terms: data.accepted_terms || false
          });
        }
      })
      .catch(() => {});
  }, [user]);

  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    setSuccess(false);
    try {
      const tok = getToken();
      const res = await fetch(`${API}/api/creator`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${tok}` },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Errore');
      setSuccess(true);
      setExisting(form);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  if (loading || !user) return null;

  const inputStyle = {
    width: '100%', padding: '0.65rem 0.75rem',
    background: '#0e0e13', border: '1px solid #2a2a3f',
    borderRadius: 6, color: '#fff', fontSize: 14,
    marginBottom: '0.75rem', boxSizing: 'border-box'
  };

  const labelStyle = { fontSize: 12, color: '#888', display: 'block', marginBottom: 4 };

  return (
    <div>
      <Navbar />
      <div className="container" style={{ maxWidth: 560 }}>

        <h2 style={{ fontSize: 22, margin: '1.5rem 0 0.25rem' }}>🎙️ Diventa Creator</h2>
        <p style={{ fontSize: 13, color: '#666', marginBottom: '1.5rem' }}>
          Per ricevere i payout dai tuoi stream devi completare i tuoi dati fiscali.
          Le informazioni sono conservate in modo sicuro e usate solo per i pagamenti.
        </p>

        {existing?.verified && (
          <div style={{
            background: '#0a1f0a', border: '1px solid #2a5a2a',
            borderRadius: 8, padding: '0.75rem 1rem', marginBottom: '1rem',
            fontSize: 13, color: '#4caf50'
          }}>
            ✅ Profilo verificato — sei abilitato a ricevere payout.
          </div>
        )}

        {existing && !existing.verified && (
          <div style={{
            background: '#1a1500', border: '1px solid #4a3f00',
            borderRadius: 8, padding: '0.75rem 1rem', marginBottom: '1rem',
            fontSize: 13, color: '#ffd54f'
          }}>
            ⏳ Dati inviati — in attesa di verifica da parte nostra.
          </div>
        )}

        {success && (
          <div style={{
            background: '#0a1f0a', border: '1px solid #2a5a2a',
            borderRadius: 8, padding: '0.75rem 1rem', marginBottom: '1rem',
            fontSize: 13, color: '#4caf50'
          }}>
            ✅ Dati salvati con successo! Ti contatteremo per la verifica.
          </div>
        )}

        {error && <p className="error-text" style={{ marginBottom: '1rem' }}>{error}</p>}

        <form onSubmit={handleSubmit} style={{
          background: '#0e0e13', border: '1px solid #2a2a3f',
          borderRadius: 12, padding: '1.5rem'
        }}>
          <label style={labelStyle}>Nome e cognome *</label>
          <input
            style={inputStyle}
            placeholder="Mario Rossi"
            value={form.full_name}
            onChange={e => setForm(p => ({ ...p, full_name: e.target.value }))}
            required
          />

          <label style={labelStyle}>Data di nascita *</label>
          <input
            type="date"
            style={inputStyle}
            value={form.birth_date}
            onChange={e => setForm(p => ({ ...p, birth_date: e.target.value }))}
            required
          />

          <label style={labelStyle}>Codice fiscale *</label>
          <input
            style={inputStyle}
            placeholder="RSSMRA80A01H501U"
            value={form.fiscal_code}
            onChange={e => setForm(p => ({ ...p, fiscal_code: e.target.value.toUpperCase() }))}
            maxLength={16}
            required
          />

          <label style={labelStyle}>Numero documento d'identità *</label>
          <input
            style={inputStyle}
            placeholder="CA00000AA (carta d'identità / passaporto)"
            value={form.document_number}
            onChange={e => setForm(p => ({ ...p, document_number: e.target.value }))}
            required
          />

          <label style={labelStyle}>IBAN *</label>
          <input
            style={inputStyle}
            placeholder="IT60 X054 2811 1010 0000 0123 456"
            value={form.iban}
            onChange={e => setForm(p => ({ ...p, iban: e.target.value }))}
            required
          />
          <p style={{ fontSize: 11, color: '#555', margin: '-0.5rem 0 0.75rem' }}>
            I payout vengono effettuati tramite bonifico bancario sull'IBAN indicato.
          </p>

                 {/* Accettazione termini */}
          <div style={{
            background: '#0a0a0f', border: '1px solid #2a2a3f',
            borderRadius: 8, padding: '1rem', marginBottom: '1rem'
          }}>
            <p style={{ fontSize: 12, color: '#888', lineHeight: 1.6, margin: '0 0 0.75rem' }}>
              Dichiaro di avere almeno 18 anni, che i dati inseriti sono veritieri e che
              sono responsabile della corretta dichiarazione fiscale dei proventi ricevuti
              tramite Cam2Me. I payout sono soggetti alle normative fiscali italiane vigenti.
            </p>
            <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={form.accepted_terms}
                onChange={e => setForm(p => ({ ...p, accepted_terms: e.target.checked }))}
                required
              />
              <span style={{ fontSize: 13, color: '#ccc' }}>Accetto e confermo</span>
            </label>
          </div>
          <button type="submit" disabled={busy || !form.accepted_terms} style={{ width: '100%', padding: '0.75rem' }}>
            {busy ? 'Salvataggio...' : existing ? 'Aggiorna dati' : 'Invia dati'}
          </button>
        </form>

        <p style={{ fontSize: 11, color: '#444', marginTop: '1rem', textAlign: 'center' }}>
          I tuoi dati sono trattati secondo la nostra{' '}
          <a href="/privacy" style={{ color: '#6a3de8' }}>Privacy Policy</a>.
          Non vengono condivisi con terzi salvo obblighi di legge.
        </p>
      </div>
    </div>
  );
}
