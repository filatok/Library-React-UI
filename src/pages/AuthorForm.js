import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

/* ── Shared style tokens ── */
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

function AuthorForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [author, setAuthor] = useState({ name: "", nationality: "", birthdate: "" });
  const [books, setBooks] = useState([]);
  const [allBooks, setAllBooks] = useState([]);
  const [selectedBookId, setSelectedBookId] = useState("");
  const [loading, setLoading] = useState(true);
  const [hoveredBook, setHoveredBook] = useState(null);

  useEffect(() => {
    if (!id || id === "new") { setLoading(false); return; }
    setLoading(true);
    Promise.all([
      axios.get(`http://localhost:8080/authors/${id}`),
      axios.get(`http://localhost:8080/authors/${id}/books`),
      axios.get(`http://localhost:8080/books`),
    ])
      .then(([authorRes, booksRes, allBooksRes]) => {
        setAuthor(authorRes.data);
        setBooks(booksRes.data);
        setAllBooks(allBooksRes.data);
      })
      .catch((e) => alert(`ERROR: ${e.message}`))
      .finally(() => setLoading(false));
  }, [id]);

  const unassignedBooks = allBooks.filter(b => !books.some(ab => ab.id === b.id));

  const handleDeleteBook = (bookId, authorId) => {
    axios.delete(`http://localhost:8080/authors/${authorId}/books/${bookId}`)
      .then(() => setBooks(prev => prev.filter(b => b.id !== bookId)))
      .catch(e => alert(`ERROR: ${e.message}`));
  };

  const handleAddBook = (authorId) => {
    if (!selectedBookId) return;
    const book = allBooks.find(b => b.id === parseInt(selectedBookId));
    if (book) {
      axios.post(`http://localhost:8080/authors/${authorId}/books/${selectedBookId}`)
        .then(() => {
          setBooks(prev => prev.some(b => b.id === book.id) ? prev : [...prev, book]);
          setSelectedBookId("");
        })
        .catch(e => alert(`ERROR: ${e.message}`));
    }
  };

  const handleSave = () => {
    const request = author.id
      ? axios.put(`http://localhost:8080/authors/${author.id}`, author)
      : axios.post(`http://localhost:8080/authors`, author);
    request
      .then(() => { alert(author.id ? "Author saved" : "Author created"); navigate("/authors"); })
      .catch(e => alert(`ERROR: ${e.message}`));
  };

  if (loading) return (
    <div style={{ textAlign: 'center', padding: 80, color: 'var(--ink-muted)', fontStyle: 'italic' }}>
      Loading…
    </div>
  );

  return (
    <div style={{ maxWidth: 780, margin: '40px auto', padding: '0 24px' }}>
      {/* Page title */}
      <h1 style={{
        fontFamily: 'var(--font-display)',
        fontSize: 26,
        fontWeight: 700,
        color: 'var(--ink)',
        marginBottom: 24,
        letterSpacing: '-0.01em',
      }}>
        {author.id ? 'Edit Author' : 'New Author'}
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
            <label style={labelStyle}>Name</label>
            <input
              style={inputStyle}
              type="text"
              value={author.name ?? ""}
              onChange={e => setAuthor(prev => ({ ...prev, name: e.target.value }))}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
              placeholder="Full name"
            />
          </div>
          <div>
            <label style={labelStyle}>Nationality</label>
            <input
              style={inputStyle}
              type="text"
              value={author.nationality ?? ""}
              onChange={e => setAuthor(prev => ({ ...prev, nationality: e.target.value }))}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
              placeholder="e.g. Russian"
            />
          </div>
          <div>
            <label style={labelStyle}>Birthdate</label>
            <input
              style={inputStyle}
              type="date"
              value={author.birthdate ?? ""}
              onChange={e => setAuthor(prev => ({ ...prev, birthdate: e.target.value }))}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
            />
          </div>
        </div>
      </div>

      {/* Books section — only for existing authors */}
      {author.id && (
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
            Books
          </h2>

          {books.length > 0 ? (
            <div style={{ overflowX: 'auto', marginBottom: 20 }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1.5px solid var(--border)' }}>
                    {['Title', 'ISBN', 'Category', 'Year', ''].map((h, i) => (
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
                  {books.map(b => (
                    <tr
                      key={b.id}
                      onMouseEnter={() => setHoveredBook(b.id)}
                      onMouseLeave={() => setHoveredBook(null)}
                      style={{
                        borderBottom: '1px solid var(--border)',
                        background: hoveredBook === b.id ? 'var(--accent-light)' : 'transparent',
                        transition: 'background 0.15s',
                      }}
                    >
                      <td style={{ padding: '10px 12px', fontSize: 14, color: 'var(--ink)' }}>{b.title}</td>
                      <td style={{ padding: '10px 12px', fontSize: 13, color: 'var(--ink-muted)' }}>{b.ISBN}</td>
                      <td style={{ padding: '10px 12px', fontSize: 13, color: 'var(--ink-muted)' }}>{b.category}</td>
                      <td style={{ padding: '10px 12px', fontSize: 13, color: 'var(--ink-muted)' }}>{b.publicationYear}</td>
                      <td style={{ padding: '10px 12px', textAlign: 'right' }}>
                        <button
                          onClick={() => handleDeleteBook(b.id, author.id)}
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
              No books assigned yet.
            </p>
          )}

          {/* Add book row */}
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <select
              value={selectedBookId}
              onChange={e => setSelectedBookId(e.target.value)}
              style={{ ...inputStyle, width: 'auto', flex: 1 }}
              onFocus={e => e.target.style.borderColor = 'var(--accent)'}
              onBlur={e => e.target.style.borderColor = 'var(--border)'}
            >
              <option value="">— Select a book to add —</option>
              {unassignedBooks.map(b => (
                <option key={b.id} value={b.id}>{b.title}</option>
              ))}
            </select>
            <button
              onClick={() => handleAddBook(author.id)}
              style={{ ...btnBase, background: 'var(--green)', color: '#fff', whiteSpace: 'nowrap' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#2f6637'; e.currentTarget.style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'var(--green)'; e.currentTarget.style.transform = 'none'; }}
            >
              + Add Book
            </button>
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
        <button
          onClick={() => navigate("/authors")}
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
          Save Author
        </button>
      </div>
    </div>
  );
}

export default AuthorForm;
