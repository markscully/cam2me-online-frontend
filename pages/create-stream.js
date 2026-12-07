import { useState } from 'react';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

const CATEGORIES = ['Musica', 'Gaming', 'Arte', 'Cucina', 'Sport', 'Tecnologia', 'Chiacchiere', 'Adulti'];

export default function CreateStream() {
  const [form, setForm] = useState({ title: '', category: '' });
  const [birthDate, setBirthDate] = useState('');
  const [adultiChecked, setAdultiChecked] = useState(false);
  const [error, setError] = useState('');
  const { user, loading } = useAuth();
  const router = useRouter();

  if (loading) return null;

  if (!user) {
    return (
      <div>
        <Navbar />
        <div className="container"><p>Devi accedere per andare live.</p></div>
      </div>
    );
  }

  const isAdulti = form.category === 'Adulti';

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (!form.category) {
      setError('Seleziona una categoria per continuare.');
      return;
    }

    // Verifica età per categoria Adulti
    if (isAdulti) {
      if (!adultiChecked) {
        setError('Devi confermare di avere più di 18 anni per trasmettere nella categoria Adulti.');
        return;
      }
      if (!birthDate) {
        setError('Inserisci la tua data di nascita per continuare.');
        return;
      }
      const birth = new Date(birthDate);
      const today = new Date();
      const age = today.getFullYear() - birth.getFullYear() -
        (today < new Date(today.getFullYear(), birth.getMonth(), birth.getDate()) ? 1 : 0);
      if (age < 18) {
        setError('Devi avere almeno 18 anni per trasmettere nella categoria Adulti.');
        return;
      }
    }

    try {
      const stream = await api.createStream(form);
      router.push(`/stream/${stream.id}?broadcaster=1`);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <Navbar />
      <div className="form-box">
        <h2>Vai Live su Cam2Me</h2>
        <form onSubmit={handleSubmit}>
          <label style={{ fontSize: 13, color: '#aaa' }}>Titolo dello stream</label>
          <input
            placeholder="Es. Gaming con gli iscritti!"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            required
          />
          <label style={{ fontSize: 13, color: '#aaa', marginTop: 8, display: 'block' }}>Categoria</label>
          <select
            value={form.category}
            onChange={e => setForm({ ...form, category: e.target.value })}
            required
            style={{ width: '100%', padding: '0.6rem', background: '#0f0f12', border: '1px solid #333', borderRadius: 4, color: '#fff', marginTop: 4 }}
          >
            <option value="" disabled>Seleziona categoria...</option>
            {CATEGORIES.map(c => (
              <option key={c} value={c}>{c === 'Adulti' ? '🔞 Adulti' : c}</option>
            ))}
          </select>

          {/* Box verifica età — appare solo se si sceglie Adulti */}
          {isAdulti && (
            <div style={{
              marginTop: '1rem',
              background: '#1a0a0a',
              border: '1px solid #c62828',
              borderRadius: 8,
              padding: '1rem'
            }}>
              <p style={{ fontSize: 13, color: '#ff8a80', fontWeight: 600, margin: '0 0 0.75rem' }}>
                🔞 Verifica età — Categoria Adulti
              </p>
              <p style={{ fontSize: 12, color: '#aaa', margin: '0 0 0.75rem', lineHeight: 1.6 }}>
                La categoria Adulti è riservata a contenuti sensuali per maggiorenni.
                Sono vietati: atti sessuali espliciti, nudità totale, alcol, fumo, linguaggio volgare e violenza.
              </p>

              <label style={{ fontSize: 12, color: '#aaa', display: 'block', marginBottom: 4 }}>
                Data di nascita *
              </label>
              <input
                type="date"
                value={birthDate}
                onChange={e => setBirthDate(e.target.value)}
                required={isAdulti}
                style={{
                  width: '100%',
                  padding: '0.6rem',
                  background: '#0f0f12',
                  border: '1px solid #c62828',
                  borderRadius: 4,
                  color: '#fff',
                  marginBottom: '0.75rem',
                  boxSizing: 'border-box'
                }}
              />

              <p style={{ fontSize: 12, color: '#aaa', lineHeight: 1.6, margin: '0 0 0.5rem' }}>
                Confermo di avere più di 18 anni e di essere consapevole delle regole della categoria Adulti.
                Sono responsabile dei contenuti che trasmetto.
              </p>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <input
                  type="checkbox"
                  id="adulti-check"
                  checked={adultiChecked}
                  onChange={e => setAdultiChecked(e.target.checked)}
                />
                <label htmlFor="adulti-check" style={{ fontSize: 12, color: '#aaa', cursor: 'pointer', margin: 0 }}>
                  Accetto e confermo
                </label>
              </div>
            </div>
          )}

          {error && <p className="error-text">{error}</p>}
          <button type="submit" style={{ width: '100%', marginTop: '1rem' }}>Crea stream e vai live</button>
        </form>
        <p style={{ fontSize: 12, color: '#666', marginTop: '1rem' }}>
          La tua webcam verrà attivata direttamente nel browser tramite LiveKit — oppure trovi tutto il necessario per usare obs o stramlabs.
        </p>
      </div>
    </div>
  );
}
