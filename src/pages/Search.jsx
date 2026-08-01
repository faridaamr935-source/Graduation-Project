import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchBooks } from "../services/openLibraryApi";
import BookCard from "../components/BookCard";
import Loader from "../components/Loader";
import { FaSearch } from "react-icons/fa";

function normalizeDoc(doc) {
  return {
    key: doc.key,
    title: doc.title,
    author: doc.author_name?.[0] || "",
    coverId: doc.cover_i,
  };
}

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlQuery = searchParams.get("q") || "";

  const [inputValue, setInputValue] = useState(urlQuery);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    if (urlQuery.trim() === "") return;

    async function runSearch() {
      setLoading(true);
      setSearched(true);
      try {
        const docs = await searchBooks(urlQuery);
        setBooks(docs.map(normalizeDoc));
      } catch (err) {
        setBooks([]);
      }
      setLoading(false);
    }

    runSearch();
  }, [urlQuery]);

  function handleSubmit(e) {
    e.preventDefault();
    if (inputValue.trim() === "") return;
    setSearchParams({ q: inputValue });
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="font-serif text-2xl md:text-3xl font-semibold text-ink dark:text-darktext mb-6">
        Search for a book
      </h1>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-10 max-w-xl">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="Enter a book title or author..."
          className="flex-1 bg-paper dark:bg-darkcard border border-coffee/20 dark:border-darkborder text-ink dark:text-darktext rounded-full px-4 py-2 outline-none focus:border-coffee"
        />
        <button
          type="submit"
          className="bg-coffee text-cream px-5 rounded-full flex items-center gap-2 hover:bg-coffee-dark transition"
        >
          <FaSearch /> Search
        </button>
      </form>

      {loading && <Loader />}

      {!loading && searched && books.length === 0 && (
        <p className="text-ink-light dark:text-darktext-light text-center py-10">
          No results for "{urlQuery}", try another keyword
        </p>
      )}

      {!loading && !searched && (
        <p className="text-ink-light dark:text-darktext-light text-center py-10">
          Type a book title or author to start searching
        </p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {books.map((book) => (
          <BookCard key={book.key} book={book} />
        ))}
      </div>
    </div>
  );
}