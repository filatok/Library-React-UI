import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

const inputStyle = {
  width: '100%',
  padding: '9px 13px',
  border: '1.5px solid var(--border)',
  borderRadius: 'var(--radius-sm)',
  background: 'var(--bg)',
  color: 'var(--ink)',
  fontFamily: 'var(--font-body)',
  fontSize: 14,
  outline: 'none',
  transition: 'border-color 0.15s',
};

const labelStyle = {
  display: 'block',
  fontWeight: 500,
  fontSize: 12,
  letterSpacing: '0.07em',
  textTransform: 'uppercase',
  color: 'var(--ink-muted)',
  marginBottom: 6,
};

const btnBase = {
  border: 'none',
  borderRadius: 'var(--radius-sm)',
  padding: '9px 22px',
  fontFamily: 'var(--font-body)',
  fontWeight: 500,
  fontSize: 14,
  cursor: 'pointer',
  transition: 'all 0.15s',
};

function BookForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [book, setBook] = useState({ title: "", category: "", publicationYear: 0, ISBN: "" });
  const [authors, setAuthors] = useState([]);
  const [allAuthors, setAllAuthors] = useState([]);
  const [selectedAuthorId, setSelectedAuthorId] = useState("");
  const [loading, setLoading] = useState(true);
  const [hoveredAuthor, setHoveredAuthor] = useState(null);

  useEffect(() => {
    if (!id || id === "new") { setLoading(false); return; }
    setLoading(true);
    Promise.all([
      axios.get(`http://localhost:8080/books/${id}`),
      axios.get(`http://localhost:8080/books/${id}/authors`),
      axios.get(`http://localhost:8080/authors`),
    ])
      .then(([bookRes, authorsRes, allAuthorsRes]) => {
        setBook(bookRes.data);
        setAuthors(authorsRes.data);
        setAllAuthors(allAuthorsRes.data);
      })
      .catch(e => alert(`ERROR: ${e.message}`))
      .finally(() => setLoading(false));
  }, [id]);

  const unassignedAuthors = allAuthors.filter(a => !authors.some(ab => ab.id === a.id));

  const handleDeleteAuthor = (bookId, authorId) => {
    axios.delete(`http://localhost:8080/books/${bookId}/authors/${authorId}`)
      .then(() => setAuthors(prev => prev.filter(a => a.id !== authorId)))
      .catch(e => alert(`ERROR: ${e.message}`));
  };

  const handleAddAuthor = (bookId) => {
    if (!selectedAuthorId) return;
    const author = allAuthors.find(a => a.id === parseInt(selectedAuthorId));
    if (author) {
      axios.post(`http://localhost:8080/books/${bookId}/authors/${selectedAuthorId}`)
        .then(() => {
          setAuthors(prev => prev.some(a => a.id === author.id) ? prev : [...prev, author]);
          setSelectedAuthorId("");
        })
        .catch(e => alert(`ERROR: ${e.message}`));
    }
  };

  const handleSave = () => {
    const request = book.id
      ? axios.put(`http://localhost:8080/books/${book.id}`, book)
      : axios.post(`http://localhost:8080/books`, book);
    request
      .then(() => { alert(book.id ? "Book saved" : "Book created"); navigate("/books"); })
      .catch(e => alert(`ERROR: ${e.message}`));
  };

  if (loading) return (
    <div style={{ textAlign: 'center', padding: 80, color: 'var(--ink-muted)', fontStyle: 'italic' }}>
      Loading…
    </div>
  );

  return (
    <div style={{ maxWidth: 780, margin: '40px auto', padding: '0 24px' }}>
      <h1 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 26,
        fontWeight: 700,
        color: 'var(--ink)',
        marginBottom: 24,
        letterSpacing: '-0.01em',
      }}>
        {book.id ? 'Edit Book' : 'New Book'}
      </h1>

      {/* Main card */}
      <div style={{
        background: 'var(--surface)',
        border: '1.5px solid var(--border)',
        borderRadius: 'var(--radius)',
        boxShadow: 'var(--shadow-md)',
        padding: '32px',
        marginBottom: 24,
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px 24px' }}>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={labelStyle}>Title</label>
            <input
              style={inputStyle}
              type="text"
              value={book.title ?? ""}
              onChange={e => setBook(prev => ({ ...prev, title: e.target.value }))}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
              placeholder="Book title"
            />
          </div>
          <div>
            <label style={labelStyle}>Category</label>
            <input
              style={inputStyle}
              type="text"
              value={book.category ?? ""}
              onChange={e => setBook(prev => ({ ...prev, category: e.target.value }))}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
              placeholder="e.g. Fiction"
            />
          </div>
          <div>
            <label style={labelStyle}>Publication Year</label>
            <input
              style={inputStyle}
              type="number"
              value={book.publicationYear ?? 0}
              onChange={e => setBook(prev => ({ ...prev, publicationYear: e.target.value }))}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
            />
          </div>
          <div style={{ gridColumn: '1 / -1' }}>
            <label style={labelStyle}>ISBN</label>
            <input
              style={inputStyle}
              type="text"
              value={book.ISBN ?? ""}
              onChange={e => setBook(prev => ({ ...prev, ISBN: e.target.value }))}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
              placeholder="978-..."
            />
          </div>
        </div>
      </div>

      {/* Authors section — only for existing books */}
      {book.id && (
        <div style={{
          background: 'var(--surface)',
          border: '1.5px solid var(--border)',
          borderRadius: 'var(--radius)',
          boxShadow: 'var(--shadow-sm)',
          padding: '28px 32px',
          marginBottom: 24,
        }}>
          <h2 style={{
            fontFamily: 'var(--font-display)',
            fontSize: 18,
            fontWeight: 600,
            color: 'var(--ink)',
            marginBottom: 16,
          }}>
            Authors
          </h2>

          {authors.length > 0 ? (
            <div style={{ overflowX: 'auto', marginBottom: 20 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1.5px solid var(--border)' }}>
                    {['Name', 'Nationality', 'Birthdate', ''].map((h, i) => (
                      <th key={i} style={{
                        padding: '8px 12px',
                        textAlign: 'left',
                        fontSize: 11,
                        fontWeight: 500,
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: 'var(--ink-light)',
                      }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {authors.map(a => (
                    <tr
                      key={a.id}
                      onMouseEnter={() => setHoveredAuthor(a.id)}
                      onMouseLeave={() => setHoveredAuthor(null)}
                      style={{
                        borderBottom: '1px solid var(--border)',
                        background: hoveredAuthor === a.id ? 'var(--accent-light)' : 'transparent',
                        transition: 'background 0.15s',
                      }}
                    >
                      <td style={{ padding: '10px 12px', fontSize: 14, color: 'var(--ink)' }}>{a.name}</td>
                      <td style={{ padding: '10px 12px', fontSize: 13, color: 'var(--ink-muted)' }}>{a.nationality}</td>
                      <td style={{ padding: '10px 12px', fontSize: 13, color: 'var(--ink-muted)' }}>{a.birthdate}</td>
                      <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                        <button
                          onClick={() => handleDeleteAuthor(book.id, a.id)}
                          style={{ ...btnBase, padding: '4px 12px', fontSize: 12, background: 'var(--red-light)', color: 'var(--red)' }}
                          onMouseEnter={e => { e.currentTarget.style.background = 'var(--red)'; e.currentTarget.style.color = '#fff'; }}
                          onMouseLeave={e => { e.currentTarget.style.background = 'var(--red-light)'; e.currentTarget.style.color = 'var(--red)'; }}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p style={{ color: 'var(--ink-light)', fontStyle: 'italic', fontSize: 14, marginBottom: 20 }}>
              No authors assigned yet.
            </p>
          )}

          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <select
              value={selectedAuthorId}
              onChange={e => setSelectedAuthorId(e.target.value)}
              style={{ ...inputStyle, width: 'auto', flex: 1 }}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
            >
              <option value="">— Select an author to add —</option>
              {unassignedAuthors.map(a => (
                <option key={a.id} value={a.id}>{a.name}</option>
              ))}
            </select>
            <button
              onClick={() => handleAddAuthor(book.id)}
              style={{ ...btnBase, background: 'var(--green)', color: '#fff', whiteSpace: 'nowrap' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#2f6637'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--green)'; e.currentTarget.style.transform = 'none'; }}
            >
              + Add Author
            </button>
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
        <button
          onClick={() => navigate("/books")}
          style={{ ...btnBase, background: 'var(--surface2)', color: 'var(--ink-muted)', border: '1.5px solid var(--border)' }}
          onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--border-strong)'}
          onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--border)'}
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          style={{ ...btnBase, background: 'var(--accent)', color: '#fff', boxShadow: '0 2px 8px rgba(200,96,42,0.25)' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent-hover)'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.transform = 'none'; }}
        >
          Save Book
        </button>
      </div>
    </div>
  );
}

export default BookForm;
