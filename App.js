import React, { useState } from "react";
import "./index.css";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false); // ✅ track if search was triggered
  const [error, setError] = useState(null); // ✅ track network errors

  const handleSearch = async () => {
    if (!query.trim()) return;
    setSearched(true);    // ✅ mark that a search has been done
    setLoading(true);
    setError(null);       // reset error
    setBooks([]);         // reset books while loading

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?title=${query}`
      );

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const data = await response.json();
      setBooks(data.docs || []);
    } catch (error) {
      console.error("Error fetching books:", error);
      setError("⚠️ Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>📚 Book Finder</h1>
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by title..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <button onClick={handleSearch}>Search</button>
        </div>
      </header>

      {/* ✅ Show loading */}
      {loading && <p className="loading">Loading books...</p>}

      {/* ✅ Show network error if occurs */}
      {!loading && error && <p className="no-results">{error}</p>}

      {/* ✅ Show "No books found" only after search is triggered */}
      {!loading && searched && !error && books.length === 0 && (
        <p className="no-results">No books found. Try another title.</p>
      )}

      {/* ✅ Show books */}
      <div className="book-grid">
        {books.map((book, index) => (
          <div className="book-card" key={index}>
            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                alt={book.title || "Book cover"}
              />
            ) : (
              <div className="placeholder">No Image</div>
            )}
            <h3>{book.title}</h3>
            <p>{book.author_name ? book.author_name.join(", ") : "Unknown"}</p>
            {book.first_publish_year && (
              <p className="year">📅 {book.first_publish_year}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;