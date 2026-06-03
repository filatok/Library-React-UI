import LibraryDataTable from "../components/LibraryDataTable";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Authors = () => {
  const [authors, setAuthors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => { loadData(); }, []);

  const loadData = () => {
    axios.get('http://localhost:8080/authors')
      .then(r => setAuthors(r.data))
      .catch(console.error);
  };

  const editAuthor = ({ id }) => navigate(`/authors/${id}`);
  const createAuthor = () => navigate(`/authors/new`);

  const deleteAuthor = ({ id, name }) => {
    if (!window.confirm(`Do you want to delete ${name}?`)) return;
    axios.delete(`http://localhost:8080/authors/${id}`)
      .then(() => { alert('Author deleted'); loadData(); })
      .catch(console.error);
  };

  return (
    <LibraryDataTable
      title="Authors"
      columns={['Name', 'Nationality', 'Birthdate']}
      rows={authors.map(c => ({
        id: c.id,
        name: c.name,
        rowData: [c.name, c.nationality, c.birthdate],
      }))}
      onEdit={editAuthor}
      onDelete={deleteAuthor}
      onCreate={createAuthor}
    />
  );
};

export default Authors;
