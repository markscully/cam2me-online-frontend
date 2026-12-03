// frontend/pages/profile.js
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';

const API = process.env.NEXT_PUBLIC_API_URL;

function getToken() {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
}

function formatDuration(start, end) {
  if (!start) return '—';
  const ms = (end ? new Date(end) : new Date()) - new Date(start);
  if (ms < 0) return '—';
  const totalSeconds = Math.floor(ms / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

export default function ProfilePage() {
  const { user, balance } = useAuth();
  const router = useRouter();

  const [transactions, setTransactions] = useState([]);
  const [streams, setStreams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState('overview'); // 'overview' | 'transactions' | 'streams'

  useEffect(() => {
    if (!user) { router.push('/login'); return; }
    fetchData();
  }, [user]);

  async function fetchData() {
    setLoading(true);
    const tok = getToken();
    try {
      const [txRes, stRes] = await Promise.all([
        fetch(`${API}/api/profile/transactions`, {
          headers: { Authorization: `Bearer ${tok}` }
        }),
        fetch(`${API}/api/profile/streams`, {
          headers: { Authorization: `Bearer ${tok}` }
        }),
      ]);
      const txData = await txRes.json();
      const stData = await stRes.json();
      setTransactions(Array.isArray(txData) ? txData : []);
      setStreams(Array.isArray(stData) ? stData : []);
    } catch (err) {
      console.error('[profile]', err);
    }
    setLoading(false);
  }

  if (!user) return null;

  const totalTipsReceived = transactions
    .filter(t => t.type === 'tip_received')
    .reduce((sum, t) => sum + Number(t.amount), 0);

  const totalTipsSent = transactions
    .filter(t => t.type === 'tip_sent')
    .reduce((sum, t) => sum + Math.abs(Number(t.amount)), 0);

  const totalStreams = streams.length;

  const typeLabel = (type) => {
    const map = {
      tip_sent: { label: 'Tip inviata', color: '#e74c3c' },
      tip_received: { label: 'Tip ricevuta', color: '#4caf50' },
      purchase: { label: 'Acquisto token', color: '#4fc3f7' },
      commission: { label: 'Commissione', color: '#a78bfa' },
    };
    return map[type] || { label: type, color: '#888' };
  };

  const tabStyle = (t) => ({
    padding: '8px 18px',
    fontSize: 13,
    fontWeight: tab === t ? 600 : 400,
    color: tab === t ? '#a78bfa' : '#666',
    background: 'transparent',
    border: 'none',
    borderBottom: tab === t ? '2px solid #a78bfa' : '2px solid transparent',
    cursor: 'pointer',
  });

  return (
    <div>
      <Navbar />
      <div className="container" style={{ maxWidth: 720 }}>
        {/* HEADER PROFILO */}
        <div style={{
          background: '#0e0e13', border: '1px solid #2a2a3f',
          borderRadius: 12, padding: '1.5rem', marginBottom: '1.5rem',
          display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap'
        }}>
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            background: '#1a1a2e', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: 32, flexShrink: 0,
            overflow: 'hidden'
          }}>
            {user.avatar_url
              ? <img src={user.avatar_url} alt="avatar" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              : '👤'}
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <h2 style={{ margin: 0, fontSize: 20 }}>{user.username}</h2>
            <p style={{ margin: '4px 0 0', fontSize: 13, color: '#666' }}>{user.email}</p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p style={{ margin: 0, fontSize: 13, color: '#888' }}>Saldo</p>
            <p style={{ margin: 0, fontSize: 22, fontWeight: 700, color: '#a78bfa' }}>
              🪙 {balance ?? 0}
            </p>
          </div>
        </div>

        {/* TABS */}
        <div style={{
          display: 'flex', borderBottom: '1px solid #2a2a3f',
          marginBottom: '1.2rem', gap: 0
        }}>
          <button style={tabStyle('overview')} onClick={() => setTab('overview')}>Panoramica</button>
          <button style={tabStyle('transactions')} onClick={() => setTab('transactions')}>Transazioni</button>
          <button style={tabStyle('streams')} onClick={() => setTab('streams')}>I miei stream</button>
        </div>

        {loading ? (
          <p style={{ color: '#555', fontSize: 13 }}>Caricamento...</p>
        ) : (
          <>
            {/* TAB PANORAMICA */}
            {tab === 'overview' && (
              <div>
                {/* Stat card */}
                <div style={{
                  display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
                  gap: '1rem', marginBottom: '1.5rem'
                }}>
                  {[
                    { label: 'Token ricevuti', value: `🪙 ${totalTipsReceived}`, color: '#4caf50' },
                    { label: 'Token inviati', value: `🪙 ${totalTipsSent}`, color: '#e74c3c' },
                    { label: 'Stream effettuati', value: `🎥 ${totalStreams}`, color: '#a78bfa' },
                  ].map(stat => (
                    <div key={stat.label} style={{
                      background: '#0e0e13', border: '1px solid #2a2a3f',
                      borderRadius: 10, padding: '1rem', textAlign: 'center'
                    }}>
                      <p style={{ margin: 0, fontSize: 22, fontWeight: 700, color: stat.color }}>{stat.value}</p>
                      <p style={{ margin: '4px 0 0', fontSize: 12, color: '#666' }}>{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Ultimi stream */}
                <h3 style={{ fontSize: 14, color: '#888', marginBottom: '0.6rem' }}>Ultimi stream</h3>
                {streams.slice(0, 3).length === 0 ? (
                  <p style={{ color: '#444', fontSize: 13 }}>Nessuno stream ancora.</p>
                ) : streams.slice(0, 3).map(s => (
                  <div key={s.id} style={{
                    background: '#0e0e13', border: '1px solid #2a2a3f',
                    borderRadius: 8, padding: '0.75rem 1rem', marginBottom: '0.5rem',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8
                  }}>
                    <div>
                      <p style={{ margin: 0, fontSize: 13, fontWeight: 500 }}>{s.title}</p>
                      <p style={{ margin: '2px 0 0', fontSize: 11, color: '#555' }}>
                        {new Date(s.created_at).toLocaleDateString('it-IT')}
                        {s.category && <span style={{ color: '#6a3de8', marginLeft: 8 }}>{s.category}</span>}
                      </p>
                    </div>
                    {s.is_live
                      ? <span style={{ color: '#e53935', fontSize: 12, fontWeight: 600 }}>● LIVE ora</span>
                      : <span style={{ color: '#444', fontSize: 12 }}>Terminato</span>}
                  </div>
                ))}

                {/* Ultime transazioni */}
                <h3 style={{ fontSize: 14, color: '#888', margin: '1.2rem 0 0.6rem' }}>Ultime transazioni</h3>
                {transactions.slice(0, 5).length === 0 ? (
                  <p style={{ color: '#444', fontSize: 13 }}>Nessuna transazione.</p>
                ) : transactions.slice(0, 5).map(t => {
                  const tl = typeLabel(t.type);
                  return (
                    <div key={t.id} style={{
                      background: '#0e0e13', border: '1px solid #2a2a3f',
                      borderRadius: 8, padding: '0.75rem 1rem', marginBottom: '0.5rem',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                    }}>
                      <div>
                        <span style={{ fontSize: 12, color: tl.color, fontWeight: 600 }}>{tl.label}</span>
                        <p style={{ margin: '2px 0 0', fontSize: 11, color: '#555' }}>
                          {new Date(t.created_at).toLocaleString('it-IT')}
                        </p>
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: Number(t.amount) >= 0 ? '#4caf50' : '#e74c3c' }}>
                        {Number(t.amount) >= 0 ? '+' : ''}{t.amount} 🪙
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB TRANSAZIONI */}
            {tab === 'transactions' && (
              <div>
                {transactions.length === 0 ? (
                  <p style={{ color: '#555', fontSize: 13 }}>Nessuna transazione.</p>
                ) : transactions.map(t => {
                  const tl = typeLabel(t.type);
                  return (
                    <div key={t.id} style={{
                      background: '#0e0e13', border: '1px solid #2a2a3f',
                      borderRadius: 8, padding: '0.9rem 1rem', marginBottom: '0.6rem',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                    }}>
                      <div>
                        <span style={{ fontSize: 13, color: tl.color, fontWeight: 600 }}>{tl.label}</span>
                        {t.note && <p style={{ margin: '2px 0 0', fontSize: 12, color: '#666' }}>{t.note}</p>}
                        <p style={{ margin: '3px 0 0', fontSize: 11, color: '#444' }}>
                          {new Date(t.created_at).toLocaleString('it-IT')}
                        </p>
                      </div>
                      <span style={{ fontSize: 15, fontWeight: 700, color: Number(t.amount) >= 0 ? '#4caf50' : '#e74c3c' }}>
                        {Number(t.amount) >= 0 ? '+' : ''}{t.amount} 🪙
                      </span>
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB STREAM */}
            {tab === 'streams' && (
              <div>
                {/* Contatore totale */}
                <div style={{
                  background: '#0e0e13', border: '1px solid #2a2a3f',
                  borderRadius: 10, padding: '0.9rem 1.2rem',
                  marginBottom: '1rem',
                  display: 'flex', alignItems: 'center', gap: 12
                }}>
                  <span style={{ fontSize: 28 }}>🎥</span>
                  <div>
                    <p style={{ margin: 0, fontSize: 20, fontWeight: 700, color: '#a78bfa' }}>
                      {totalStreams} stream
                    </p>
                    <p style={{ margin: 0, fontSize: 12, color: '#666' }}>
                      {totalStreams === 0 ? 'Nessuno stream ancora' : 'totali effettuati'}
                    </p>
                  </div>
                </div>

                {streams.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '2rem' }}>
                    <p style={{ color: '#555', fontSize: 14 }}>Non hai ancora fatto stream.</p>
                    <a href="/" style={{ color: '#a78bfa', fontSize: 13 }}>Inizia il tuo primo stream →</a>
                  </div>
                ) : streams.map(s => (
                  <div key={s.id} style={{
                    background: '#0e0e13', border: '1px solid #2a2a3f',
                    borderRadius: 8, padding: '0.9rem 1rem',
                    marginBottom: '0.6rem',
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8
                  }}>
                    <div>
                      <p style={{ margin: 0, fontSize: 14, fontWeight: 500 }}>{s.title}</p>
                      <p style={{ margin: '3px 0 0', fontSize: 12, color: '#555' }}>
                        📅 {new Date(s.created_at).toLocaleString('it-IT', {
                          day: '2-digit', month: '2-digit', year: 'numeric',
                          hour: '2-digit', minute: '2-digit'
                        })}
                        {s.category && <span style={{ color: '#6a3de8', marginLeft: 8 }}>{s.category}</span>}
                      </p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      {!s.is_live && (
                        <span style={{
                          background: '#1a1a2e', border: '1px solid #2a2a3f',
                          borderRadius: 6, padding: '3px 10px',
                          fontSize: 12, color: '#a78bfa'
                        }}>
                          ⏱ {formatDuration(s.created_at, s.ended_at)}
                        </span>
                      )}
                      {s.is_live
                        ? <span style={{ color: '#e53935', fontSize: 12, fontWeight: 600 }}>● LIVE ora</span>
                        : <span style={{ color: '#444', fontSize: 12 }}>Terminato</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
