import { useNavigate, useLocation } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navLink = (path, label) => {
    const active = location.pathname.startsWith(path);
    return (
      <button
        onClick={() => navigate(path)}
        style={{
          background: active ? 'var(--accent)' : 'transparent',
          color: active ? '#fff' : 'var(--ink-muted)',
          border: active ? '1.5px solid var(--accent)' : '1.5px solid var(--border-strong)',
          borderRadius: 'var(--radius-sm)',
          padding: '7px 22px',
          fontFamily: 'var(--font-body)',
          fontWeight: 500,
          fontSize: '14px',
          letterSpacing: '0.04em',
          cursor: 'pointer',
          transition: 'all var(--transition)',
        }}
        onMouseEnter={e => { if (!active) { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)'; }}}
        onMouseLeave={e => { if (!active) { e.currentTarget.style.borderColor = 'var(--border-strong)'; e.currentTarget.style.color = 'var(--ink-muted)'; }}}
      >
        {label}
      </button>
    );
  };

  return (
    <header style={{
      background: 'var(--surface)',
      borderBottom: '1.5px solid var(--border)',
      boxShadow: 'var(--shadow-sm)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
    }}>
      <div style={{
        maxWidth: 1100,
        margin: '0 auto',
        padding: '0 32px',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <div
          onClick={() => navigate('/')}
          style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}
        >
          <span style={{ fontSize: 26 }}>📚</span>
          <span style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '22px',
            color: 'var(--ink)',
            letterSpacing: '-0.01em',
          }}>
            Librarium
          </span>
        </div>

        {/* Nav */}
        <nav style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          {navLink('/authors', 'Authors')}
          {navLink('/books', 'Books')}
        </nav>
      </div>
    </header>
  );
};

export default Header;
