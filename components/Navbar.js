import Link from 'next/link';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout, balance } = useAuth();

  return (
    <nav className="navbar">
     <Link href="/" style={{ textDecoration: 'none' }}>
  <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: '-0.5px' }}>
    <span style={{ background: 'linear-gradient(135deg, #a78bfa, #6a3de8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>cam2me</span>
    <span style={{ color: '#c9c8c5', fontWeight: 600 }}>.online</span>
  </span>
</Link>
      <div>
        {user ? (
          <>
            <Link href="/tokens">
              <span style={{ color: '#ffd54f', marginLeft: '1rem' }}>🪙 {balance}</span>
            </Link>
            <Link href="/messages">
              <span style={{ marginLeft: '1rem', color: '#c9c8c5' }}>Messaggi</span>
            </Link>
            <Link href="/preferiti">
              <span style={{ marginLeft: '1rem', color: '#c9c8c5' }}>Preferiti</span>
            </Link>
            <Link href="/profile">
              <span style={{ marginLeft: '1rem', color: '#c9c8c5' }}>{user.username}</span>
            </Link>
            <Link href="/dashboard">
              <span style={{ marginLeft: '1rem', color: '#888', fontSize: 13 }}>Dashboard</span>
            </Link>
            <Link href="/create-stream"><button style={{ marginLeft: '1rem' }}>Vai Live</button></Link>
            <button onClick={logout} style={{ marginLeft: '0.5rem', background: 'transparent', border: '1px solid #444', color: '#888' }}>Esci</button>
          </>
        ) : (
          <>
            <Link href="/login"><button style={{ background: 'transparent', border: '1px solid #6a3de8', color: '#a78bfa' }}>Accedi</button></Link>
            <Link href="/register"><button>Registrati</button></Link>
          </>
        )}
      </div>
    </nav>
  );
}
