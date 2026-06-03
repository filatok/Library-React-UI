import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <main style={{
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: 'calc(100vh - 64px)',
      padding: '40px 24px',
    }}>
      <div style={{ textAlign: 'center', maxWidth: 560 }}>
        <div style={{ fontSize: 64, marginBottom: 24 }}>📖</div>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'clamp(32px, 5vw, 52px)',
          fontWeight: 700,
          color: 'var(--ink)',
          lineHeight: 1.15,
          marginBottom: 16,
          letterSpacing: '-0.02em',
        }}>
          Welcome to<br />
          <span style={{ color: 'var(--accent)' }}>Librarium</span>
        </h1>
        <p style={{
          color: 'var(--ink-muted)',
          fontSize: 17,
          lineHeight: 1.7,
          marginBottom: 36,
          fontWeight: 300,
        }}>
          Manage your collection of books and authors.<br />
          A simple, elegant library management system.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            onClick={() => navigate('/authors')}
            style={{
              background: 'var(--accent)',
              color: '#fff',
              border: 'none',
              borderRadius: 'var(--radius-sm)',
              padding: '11px 28px',
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: 15,
              cursor: 'pointer',
              boxShadow: '0 2px 8px rgba(200,96,42,0.25)',
              transition: 'all var(--transition)',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent-hover)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.transform = 'none'; }}
          >
            Browse Authors
          </button>
          <button
            onClick={() => navigate('/books')}
            style={{
              background: 'var(--surface)',
              color: 'var(--ink)',
              border: '1.5px solid var(--border-strong)',
              borderRadius: 'var(--radius-sm)',
              padding: '11px 28px',
              fontFamily: 'var(--font-body)',
              fontWeight: 500,
              fontSize: 15,
              cursor: 'pointer',
              transition: 'all var(--transition)',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border-strong)'; e.currentTarget.style.color = 'var(--ink)'; e.currentTarget.style.transform = 'none'; }}
          >
            Browse Books
          </button>
        </div>
      </div>
    </main>
  );
};

export default Home;
