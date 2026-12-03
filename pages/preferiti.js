// frontend/pages/preferiti.js
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

export default function PreferititPage() {
  const { user } = useAuth();
  const router = useRouter();
  const [follows, setFollows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) { router.push('/login'); return; }
    api.getFollows()
      .then(data => setFollows(Array.isArray(data) ? data : []))
      .catch(() => setFollows([]))
      .finally(() => setLoading(false));
  }, [user]);

  async function handleUnfollow(username) {
    await api.unfollow(username);
    setFollows(prev => prev.filter(f => f.username !== username));
  }

  if (!user) return null;

  return (
    <div>
      <Navbar />
      <div className="container" style={{ maxWidth: 640 }}>
        <h2 style={{ fontSize: 20, margin: '1.5rem 0 1rem' }}>⭐ I miei preferiti</h2>

        {loading ? (
          <p style={{ color: '#555', fontSize: 13 }}>Caricamento...</p>
        ) : follows.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem 0', color: '#555' }}>
            <p style={{ fontSize: 36, marginBottom: '0.75rem' }}>⭐</p>
            <p style={{ fontSize: 15, marginBottom: '0.5rem' }}>Non segui ancora nessuno streamer.</p>
            <p style={{ fontSize: 13 }}>
              Visita il profilo di uno streamer e clicca <strong>+ Segui</strong>.
            </p>
          </div>
        ) : (
          <div>
            {follows.map(f => (
              <div key={f.id} style={{
                background: '#0e0e13',
                border: '1px solid #2a2a3f',
                borderRadius: 10,
                padding: '0.9rem 1rem',
                marginBottom: '0.6rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1rem'
              }}>
                {/* Avatar */}
                <div style={{
                  width: 44, height: 44, borderRadius: '50%',
                  background: '#1a1a2e', flexShrink: 0,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 20, overflow: 'hidden',
                  border: f.is_live ? '2px solid #e53935' : '2px solid #2a2a3f'
                }}>
                  {f.avatar_url
                    ? <img src={f.avatar_url} alt={f.username} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    : '👤'}
                </div>

                {/* Info */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <Link href={`/profile/${f.username}`} style={{ color: '#a78bfa', fontWeight: 600, fontSize: 15, textDecoration: 'none' }}>
                    @{f.username}
                  </Link>
                  {f.is_live && (
                    <span style={{
                      marginLeft: 10, fontSize: 11, fontWeight: 700,
                      color: '#fff', background: '#e53935',
                      padding: '2px 7px', borderRadius: 4
                    }}>● LIVE</span>
                  )}
                </div>

                {/* Azioni */}
                <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                  {f.is_live && (
                    <Link href={`/profile/${f.username}`}>
                      <button style={{ fontSize: 12, padding: '6px 12px', background: '#e53935', border: 'none' }}>
                        Guarda
                      </button>
                    </Link>
                  )}
                  <button
                    onClick={() => handleUnfollow(f.username)}
                    style={{ fontSize: 12, padding: '6px 12px', background: 'transparent', border: '1px solid #444', color: '#888' }}
                  >
                    Rimuovi
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
