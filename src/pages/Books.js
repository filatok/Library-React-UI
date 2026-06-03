import LibraryDataTable from "../components/LibraryDataTable";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

const Books = () => {
  const [books, setBooks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => { loadData(); }, []);

  const loadData = () => {
    axios.get('http://localhost:8080/books')
      .then(r => setBooks(r.data))
      .catch(console.error);
  };

  const createBook = () => navigate("/books/new");
  const editBook = ({ id }) => navigate(`/books/${id}`);

  const deleteBook = ({ id, name }) => {
    if (!window.confirm(`Do you want to delete ${name}?`)) return;
    axios.delete(`http://localhost:8080/books/${id}`)
      .then(() => { alert('Book deleted'); loadData(); })
      .catch(console.error);
  };

  return (
    <LibraryDataTable
      title="Books"
      columns={['Title', 'Category', 'Publication Year', 'ISBN']}
      rows={books.map(c => ({
        id: c.id,
        name: c.title,
        rowData: [c.title, c.category, c.publicationYear, c.ISBN],
      }))}
      onEdit={editBook}
      onDelete={deleteBook}
      onCreate={createBook}
    />
  );
};

export default Books;
