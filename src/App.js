import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Authors from './pages/Authors';
import Books from './pages/Books';
import AuthorForm from "./pages/AuthorForm";
import BookForm from "./pages/BookForm";



function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header/>
          <Routes>
            <Route path='/' element={<Home />}/>
            <Route path="/authors" element={<Authors />} />
            <Route path="/authors/new" element={<AuthorForm />} />
            <Route path="/authors/:id" element={<AuthorForm />} />
            <Route path="/books" element={<Books />}/>
            <Route path="/books/new" element={<BookForm />} />
            <Route path="/books/:id" element={<BookForm />} />
          </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
