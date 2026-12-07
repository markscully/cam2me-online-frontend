import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import { io } from 'socket.io-client';
import Link from 'next/link';
import Navbar from '../../components/Navbar';
import { useAuth } from '../../context/AuthContext';
import { api, API_URL } from '../../lib/api';
import ReportButton from '../../components/ReportButton';

const TIP_PRESETS = [10, 25, 50, 100];

// Componente broadcaster LiveKit
function BroadcasterView({ streamId, onEnd, socketRef }) {
  const [status, setStatus] = useState('connecting');
  const [facingMode, setFacingMode] = useState('user');
  const [micMuted, setMicMuted] = useState(false);
  const videoRef = useRef(null);
  const currentVideoTrack = useRef(null);
  const currentAudioTrack = useRef(null);
  const lkRoomRef = useRef(null);

  useEffect(() => {
    async function start() {
      try {
        const { Room, createLocalTracks } = await import('livekit-client');
        const { token, livekitUrl } = await api.getBroadcasterToken(streamId);

        const lkRoom = new Room();
        lkRoomRef.current = lkRoom;

        lkRoom.on('connected', () => setStatus('live'));
        lkRoom.on('disconnected', () => setStatus('ended'));

        await lkRoom.connect(livekitUrl, token);

        const tracks = await createLocalTracks({
          audio: true,
          video: { facingMode: 'user' }
        });

        for (const track of tracks) {
          await lkRoom.localParticipant.publishTrack(track);

          if (track.kind === 'video') {
            currentVideoTrack.current = track;
            if (videoRef.current) track.attach(videoRef.current);
          }
          if (track.kind === 'audio') {
            currentAudioTrack.current = track;
          }
        }

        setStatus('live');
      } catch (err) {
        console.error('[LiveKit broadcaster]', err);
        setStatus('error');
      }
    }

    start();

    return () => {
      if (lkRoomRef.current) lkRoomRef.current.disconnect();
    };
  }, [streamId]);

  async function switchCamera() {
    if (!lkRoomRef.current || !currentVideoTrack.current) return;
    try {
      const newFacing = facingMode === 'user' ? 'environment' : 'user';
      const { createLocalVideoTrack } = await import('livekit-client');

      currentVideoTrack.current.stop();
      await lkRoomRef.current.localParticipant.unpublishTrack(currentVideoTrack.current);

      const newTrack = await createLocalVideoTrack({ facingMode: newFacing });
      await lkRoomRef.current.localParticipant.publishTrack(newTrack);

      if (videoRef.current) {
        videoRef.current.srcObject = null;
        newTrack.attach(videoRef.current);
      }

      currentVideoTrack.current = newTrack;
      setFacingMode(newFacing);
    } catch (err) {
      console.error('[switchCamera]', err);
    }
  }

  async function toggleMic() {
    if (!currentAudioTrack.current) return;
    if (micMuted) {
      await currentAudioTrack.current.unmute();
    } else {
      await currentAudioTrack.current.mute();
    }
    setMicMuted(prev => !prev);
  }

  async function handleEnd() {
    // 1. Notifica tutti i viewer via socket (stream_offline)
    if (socketRef?.current) {
      socketRef.current.emit('stream_ended', streamId);
    }
    // 2. Aggiorna DB via HTTP (ended_at, is_live=false)
    try { await api.endStream(streamId); } catch (e) { console.error('[endStream]', e); }
    // 3. Disconnette LiveKit
    if (lkRoomRef.current) lkRoomRef.current.disconnect();
    onEnd();
  }

  return (
    <div>
      <div style={{
        position: 'relative',
        width: '100%',
        maxWidth: 560,
        margin: '0 auto',
        background: '#000',
        borderRadius: 8,
        overflow: 'hidden'
      }}>
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          style={{
            width: '100%',
            height: 'auto',
            display: 'block',
            maxHeight: '72vh',
            objectFit: 'contain',
            background: '#000'
          }}
        />

        {status === 'connecting' && (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#ffb74d', fontSize: 14, background: 'rgba(0,0,0,0.7)'
          }}>
            Connessione in corso...
          </div>
        )}

        {status === 'error' && (
          <div style={{
            position: 'absolute', inset: 0,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#ff6b6b', fontSize: 14, textAlign: 'center',
            padding: '1rem', background: 'rgba(0,0,0,0.8)'
          }}>
            Errore connessione LiveKit.<br />
            Controlla i permessi della fotocamera.
          </div>
        )}

        {status === 'live' && (
          <div style={{
            position: 'absolute', top: 10, left: 10,
            background: '#e53935', color: '#fff',
            fontSize: 11, fontWeight: 700,
            padding: '3px 8px', borderRadius: 4
          }}>
            ● LIVE
          </div>
        )}

        {status === 'live' && (
          <div style={{
            position: 'absolute', bottom: 10, right: 10,
            display: 'flex', gap: 8
          }}>
            {/* Microfono */}
            <button
              onClick={toggleMic}
              title={micMuted ? 'Attiva microfono' : 'Silenzia microfono'}
              style={{
                background: micMuted ? 'rgba(220,50,50,0.8)' : 'rgba(0,0,0,0.6)',
                border: '1px solid rgba(255,255,255,0.3)',
                color: '#fff', borderRadius: 6,
                padding: '8px 12px', fontSize: 18,
                cursor: 'pointer', lineHeight: 1
              }}
            >
              {micMuted ? '🔇' : '🎙️'}
            </button>

            {/* Cambia camera */}
            <button
              onClick={switchCamera}
              title={facingMode === 'user' ? 'Passa a camera posteriore' : 'Passa a camera frontale'}
              style={{
                background: 'rgba(0,0,0,0.6)',
                border: '1px solid rgba(255,255,255,0.3)',
                color: '#fff', borderRadius: 6,
                padding: '8px 12px', fontSize: 18,
                cursor: 'pointer', lineHeight: 1
              }}
            >
              🔄
            </button>

            {/* Termina */}
            <button
              onClick={handleEnd}
              style={{
                background: '#c62828', border: 'none',
                color: '#fff', borderRadius: 6,
                padding: '8px 14px', fontSize: 13,
                fontWeight: 600, cursor: 'pointer'
              }}
            >
              Termina stream
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Componente viewer LiveKit — solo ricezione, niente microfono/camera
function ViewerPlayer({ streamId }) {
  const [status, setStatus] = useState('connecting');
  const [muted, setMuted] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const videoRef = useRef(null);
  const audioRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    let lkRoom;

    async function start() {
      try {
        const { Room } = await import('livekit-client');
        const { token, livekitUrl } = await api.getViewerToken(streamId);

        // audioCaptureDefaults e videoCaptureDefaults disabilitati:
        // il viewer non chiede mai permessi microfono/camera
        lkRoom = new Room({
          audioCaptureDefaults: { autoGainControl: false, echoCancellation: false, noiseSuppression: false },
          publishDefaults: { simulcast: false },
        });

        lkRoom.on('trackSubscribed', (track) => {
          if (track.kind === 'video' && videoRef.current) {
            track.attach(videoRef.current);
            setStatus('playing');
          }
          if (track.kind === 'audio' && audioRef.current) {
            track.attach(audioRef.current);
          }
        });

        lkRoom.on('disconnected', () => setStatus('offline'));
        lkRoom.on('connected', () => setStatus('waiting'));

        // connect senza acquisire media locali
        await lkRoom.connect(livekitUrl, token, {
          autoSubscribe: true,
        });
      } catch (err) {
        console.error('[LiveKit viewer]', err);
        setStatus('error');
      }
    }

    start();

    return () => {
      if (lkRoom) lkRoom.disconnect();
    };
  }, [streamId]);

  // Fullscreen listener (webkit per Safari/iOS)
  useEffect(() => {
    function onFsChange() {
      setIsFullscreen(!!(document.fullscreenElement || document.webkitFullscreenElement));
    }
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, []);

  function enableAudio() {
    if (audioRef.current) {
      audioRef.current.muted = false;
      audioRef.current.play().catch(() => {});
    }
    setMuted(false);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      const el = containerRef.current || videoRef.current;
      if (!el) return;
      (el.requestFullscreen || el.webkitRequestFullscreen || el.mozRequestFullScreen)
        ? (el.requestFullscreen?.() || el.webkitRequestFullscreen?.() || el.mozRequestFullScreen?.())
        : null;
    } else {
      (document.exitFullscreen || document.webkitExitFullscreen || document.mozCancelFullScreen)
        ? (document.exitFullscreen?.() || document.webkitExitFullscreen?.() || document.mozCancelFullScreen?.())
        : null;
    }
  }

  return (
    <div ref={containerRef} style={{ position: 'relative', background: '#000', borderRadius: 8, overflow: 'hidden' }}>
      <video
        ref={videoRef}
        autoPlay
        playsInline
        style={{
          width: '100%',
          height: 'auto',
          display: 'block',
          maxHeight: isFullscreen ? '100vh' : '72vh',
          objectFit: 'contain',
          background: '#000'
        }}
      />
      <audio ref={audioRef} autoPlay muted />

      {/* Pulsanti sovrapposti in basso a destra */}
      {status === 'playing' && (
        <div style={{ position: 'absolute', bottom: 14, right: 14, display: 'flex', gap: 8 }}>
          {/* Audio */}
          <button
            onClick={muted ? enableAudio : () => {
              if (audioRef.current) audioRef.current.muted = true;
              setMuted(true);
            }}
            style={{
              background: 'rgba(0,0,0,0.6)',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: 6,
              padding: '8px 12px',
              fontSize: 16,
              cursor: 'pointer',
              lineHeight: 1
            }}
            title={muted ? 'Attiva audio' : 'Silenzia'}
          >
            {muted ? '🔇' : '🔊'}
          </button>

          {/* Fullscreen */}
          <button
            onClick={toggleFullscreen}
            style={{
              background: 'rgba(0,0,0,0.6)',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.3)',
              borderRadius: 6,
              padding: '8px 12px',
              fontSize: 16,
              cursor: 'pointer',
              lineHeight: 1
            }}
            title={isFullscreen ? 'Esci da schermo intero' : 'Schermo intero'}
          >
            {isFullscreen ? '✕' : '⛶'}
          </button>
        </div>
      )}

      {status === 'connecting' && (
        <p style={{ color: '#ffb74d', fontSize: 13, padding: '0.5rem' }}>Connessione allo stream...</p>
      )}
      {status === 'waiting' && (
        <p style={{ color: '#888', fontSize: 13, padding: '0.5rem' }}>In attesa del broadcaster...</p>
      )}
      {status === 'offline' && (
        <p style={{ color: '#888', fontSize: 13, padding: '0.5rem' }}>Lo stream è terminato.</p>
      )}
      {status === 'error' && (
        <p className="error-text" style={{ fontSize: 13, padding: '0.5rem' }}>Errore connessione.</p>
      )}
    </div>
  );
}

export default function StreamPage() {
  const router = useRouter();
  const { id, broadcaster: isBroadcasterParam } = router.query;
  const { user, balance, setBalanceDirect } = useAuth();

  const [stream, setStream] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [viewers, setViewers] = useState(0);
  const [error, setError] = useState('');
  const [tipError, setTipError] = useState('');
  const [tipSending, setTipSending] = useState(false);
  const [chatError, setChatError] = useState('');
  const [adultiGate, setAdultiGate] = useState(false); // true = mostra schermata verifica età
  const [adultiConfirmed, setAdultiConfirmed] = useState(false);

  const socketRef = useRef(null);
  const messagesEndRef = useRef(null);

  const isBroadcaster =
    isBroadcasterParam === '1' ||
    (user && stream && stream.broadcaster === user.username);

  const token = typeof window !== 'undefined'
    ? localStorage.getItem('token')
    : null;

  useEffect(() => {
    if (!id) return;

    api.getStream(id)
      .then(s => {
        setStream(s);
        setViewers(s.viewers);
        // Se è uno stream Adulti e l'utente non è il broadcaster → mostra gate
        if (s.category === 'Adulti') {
          setAdultiGate(true);
        }
      })
      .catch(err => setError(err.message));

    api.getMessages(id).then(setMessages).catch(() => {});

    const interval = setInterval(() => {
      api.getStream(id)
        .then(s => setStream(prev => prev ? { ...prev, is_live: s.is_live } : s))
        .catch(() => {});
    }, 10000);

    return () => clearInterval(interval);
  }, [id]);

  useEffect(() => {
    if (!id || !user) return;

    const socket = io(API_URL, { auth: { token } });
    socketRef.current = socket;

    socket.on('connect', () => socket.emit('join_stream', id));
    socket.on('chat_message', msg => setMessages(prev => [...prev, msg]));
    socket.on('viewer_count', count => setViewers(count));
    socket.on('balance_update', ({ balance }) => setBalanceDirect(balance));
    socket.on('tip_error', ({ error }) => { setTipError(error); setTipSending(false); });
    socket.on('stream_offline', () => router.push('/'));
    socket.on('chat_error', ({ error }) => {
      setChatError(error);
      setTimeout(() => setChatError(''), 5000);
    });

    return () => socket.disconnect();
  }, [id, user, setBalanceDirect]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function sendMessage(e) {
    e.preventDefault();
    if (!input.trim() || !socketRef.current) return;
    socketRef.current.emit('chat_message', { streamId: id, message: input });
    setInput('');
  }

  function sendTip(amount) {
    if (!socketRef.current) return;
    setTipError('');
    setTipSending(true);
    socketRef.current.emit('send_tip', { streamId: id, amount });
    setTimeout(() => setTipSending(false), 600);
  }

  if (!stream) {
    return (
      <div><Navbar />
        <div className="container"><p>Caricamento...</p></div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <div className="container">
        {error && <p className="error-text">{error}</p>}

        <h1 style={{ fontSize: 20, margin: '0 0 4px' }}>{stream.title}</h1>

        <p style={{
          color: '#888', fontSize: 13, margin: '0 0 12px',
          display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap'
        }}>
          <Link href={`/profile/${stream.broadcaster}`}
            style={{ color: '#a78bfa', textDecoration: 'none', fontWeight: 500 }}>
            @{stream.broadcaster}
          </Link>
          {stream.category && <span style={{ color: '#6a3de8' }}>{stream.category}</span>}
          <span>&mdash; {viewers} spettatori</span>
          {stream.is_live && <span style={{ color: '#e53935' }}>● LIVE</span>}
          {user && !isBroadcaster && <ReportButton streamId={id} token={token} />}
        </p>

        {isBroadcaster ? (
          <BroadcasterView streamId={id} onEnd={() => router.push('/')} socketRef={socketRef} />
        ) : (
          <ViewerPlayer streamId={id} />
        )}

        {/* Supporto token */}
        {user && !isBroadcaster && (
          <div className="card" style={{ margin: '1rem 0' }}>
            <strong>Supporta il creator 🪙</strong>
            <p style={{ fontSize: 12, color: '#888', margin: '4px 0 8px' }}>
              Saldo: {balance} token
            </p>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {TIP_PRESETS.map(amount => (
                <button
                  key={amount}
                  disabled={tipSending || balance < amount}
                  onClick={() => sendTip(amount)}
                  style={{ fontSize: 13 }}
                >
                  🪙 {amount}
                </button>
              ))}
            </div>
            {tipError && (
              <p className="error-text" style={{ fontSize: 12, margin: '4px 0 0' }}>
                {tipError}
              </p>
            )}
            {balance < 10 && (
              <p style={{ fontSize: 12, color: '#666', marginTop: 6 }}>
                <a href="/tokens" style={{ color: '#a78bfa' }}>Acquista token →</a>
              </p>
            )}
          </div>
        )}

        {/* Chat */}
        <div className="chat-box">
          <div className="chat-messages">
            {messages.map(m => (
              <div key={m.id} className={`msg${m.is_tip ? ' tip' : ''}`}>
                {m.is_tip ? (
                  <span>
                    🪙 <span className="username">{m.username}</span> {m.message}
                  </span>
                ) : (
                  <>
                    <span className="username">{m.username}: </span>
                    <span>{m.message}</span>
                  </>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {user ? (
            <>
              {chatError && (
                <p style={{
                  padding: '0.4rem 0.75rem', fontSize: 12,
                  color: '#e74c3c', background: '#1a0a0a', margin: 0
                }}>
                  {chatError}
                </p>
              )}
              <form className="chat-input" onSubmit={sendMessage}>
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  placeholder="Scrivi un messaggio..."
                />
                <button type="submit">Invia</button>
              </form>
            </>
          ) : (
            <p style={{ padding: '0.5rem', fontSize: 13, color: '#666' }}>
              <a href="/login" style={{ color: '#a78bfa' }}>Accedi</a> per partecipare alla chat.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
