// src/App.jsx
import { useState } from "react";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import { searchBooks } from "./services/bookService";

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);

  const handleSearch = async (query) => {
    setLoading(true);
    setError("");
    try {
      const results = await searchBooks(query);
      setBooks(results);
      if (results.length === 0) {
        setError("No books found. Try another title.");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-bold text-center mb-6">📚 Book Finder</h1>

      <SearchBar onSearch={handleSearch} />

      {loading && <p className="text-center mt-4">Loading...</p>}
      {error && <p className="text-center mt-4 text-red-500">{error}</p>}

      <BookList books={books} onSelect={setSelectedBook} />

    </div>
  );
}

export default App;