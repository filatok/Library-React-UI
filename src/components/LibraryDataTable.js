import { useState } from 'react';

const LibraryDataTable = ({ title, columns, rows, onEdit, onDelete, onCreate }) => {
  const [hoveredRow, setHoveredRow] = useState(null);

  const btnBase = {
    border: 'none',
    borderRadius: 'var(--radius-sm)',
    padding: '5px 12px',
    fontFamily: 'var(--font-body)',
    fontWeight: 500,
    fontSize: 13,
    cursor: 'pointer',
    transition: 'all var(--transition)',
    letterSpacing: '0.02em',
  };

  return (
    <div style={{
      maxWidth: 1100,
      margin: '40px auto',
      padding: '0 24px',
    }}>
      {/* Header row */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
      }}>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 28,
          fontWeight: 700,
          color: 'var(--ink)',
          letterSpacing: '-0.01em',
        }}>
          {title}
        </h1>
        <button
          onClick={onCreate}
          style={{
            ...btnBase,
            background: 'var(--green)',
            color: '#fff',
            padding: '9px 22px',
            fontSize: 14,
            boxShadow: '0 2px 8px rgba(58,125,68,0.2)',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = '#2f6637'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--green)'; e.currentTarget.style.transform = 'none'; }}
        >
          + Add New
        </button>
      </div>

      {/* Card */}
      <div style={{
        background: 'var(--surface)',
        border: '1.5px solid var(--border)',
        borderRadius: 'var(--radius)',
        boxShadow: 'var(--shadow-md)',
        overflow: 'hidden',
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: 'var(--surface2)', borderBottom: '1.5px solid var(--border)' }}>
              {columns.map(c => (
                <th key={c} style={{
                  padding: '12px 18px',
                  textAlign: 'left',
                  fontFamily: 'var(--font-body)',
                  fontWeight: 500,
                  fontSize: 12,
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  color: 'var(--ink-muted)',
                }}>
                  {c}
                </th>
              ))}
              <th style={{ padding: '12px 18px', width: 80, textAlign: 'center',
                fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: 12,
                letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
                Edit
              </th>
              <th style={{ padding: '12px 18px', width: 80, textAlign: 'center',
                fontFamily: 'var(--font-body)', fontWeight: 500, fontSize: 12,
                letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
                Delete
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length + 2} style={{
                  padding: '48px 18px',
                  textAlign: 'center',
                  color: 'var(--ink-light)',
                  fontStyle: 'italic',
                  fontSize: 15,
                }}>
                  No entries yet. Add one to get started.
                </td>
              </tr>
            ) : (
              rows.map(r => (
                <tr
                  key={r.id}
                  onMouseEnter={() => setHoveredRow(r.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  style={{
                    borderBottom: '1px solid var(--border)',
                    background: hoveredRow === r.id ? 'var(--accent-light)' : 'transparent',
                    transition: 'background var(--transition)',
                  }}
                >
                  {r.rowData.map((rd, i) => (
                    <td key={i} style={{
                      padding: '13px 18px',
                      color: 'var(--ink)',
                      fontSize: 14,
                    }}>
                      {rd ?? '—'}
                    </td>
                  ))}
                  <td style={{ padding: '10px 18px', textAlign: 'center' }}>
                    <button
                      style={{ ...btnBase, background: 'var(--yellow-light)', color: 'var(--yellow)' }}
                      onClick={() => onEdit({ id: r.id, name: r.name ?? r.title })}
                      onMouseEnter={e => { e.currentTarget.style.background = 'var(--yellow)'; e.currentTarget.style.color = '#fff'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'var(--yellow-light)'; e.currentTarget.style.color = 'var(--yellow)'; }}
                    >
                      Edit
                    </button>
                  </td>
                  <td style={{ padding: '10px 18px', textAlign: 'center' }}>
                    <button
                      style={{ ...btnBase, background: 'var(--red-light)', color: 'var(--red)' }}
                      onClick={() => onDelete({ id: r.id, name: r.name ?? r.title })}
                      onMouseEnter={e => { e.currentTarget.style.background = 'var(--red)'; e.currentTarget.style.color = '#fff'; }}
                      onMouseLeave={e => { e.currentTarget.style.background = 'var(--red-light)'; e.currentTarget.style.color = 'var(--red)'; }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <p style={{ marginTop: 12, color: 'var(--ink-light)', fontSize: 13 }}>
        {rows.length} {rows.length === 1 ? 'entry' : 'entries'}
      </p>
    </div>
  );
};

export default LibraryDataTable;
