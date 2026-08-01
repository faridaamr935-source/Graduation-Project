import { useState } from "react";
import { Link } from "react-router-dom";
import { FaTrash, FaBookOpen } from "react-icons/fa";
import { useLibrary } from "../context/LibraryContext";
import { getCoverUrl } from "../services/openLibraryApi";

const TABS = [
  { value: "want", label: "Want to Read" },
  { value: "reading", label: "Reading" },
  { value: "done", label: "Finished" },
];

export default function MyLibrary() {
  const { library, removeBook, updateStatus } = useLibrary();
  const [activeTab, setActiveTab] = useState("want");

  const booksInTab = library.filter((book) => book.status === activeTab);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="font-serif text-2xl md:text-3xl font-semibold text-ink dark:text-darktext mb-2">
        My Library
      </h1>
      <p className="text-ink-light dark:text-darktext-light mb-8">
        You have {library.length} saved book{library.length !== 1 ? "s" : ""}
      </p>

      <div className="flex gap-2 mb-8 border-b border-coffee/20 dark:border-darkborder">
        {TABS.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={`px-4 py-2 text-sm font-semibold border-b-2 -mb-[1px] transition-colors ${
              activeTab === tab.value
                ? "border-coffee dark:border-gold text-coffee dark:text-gold"
                : "border-transparent text-ink-light dark:text-darktext-light hover:text-coffee dark:hover:text-gold"
            }`}
          >
            {tab.label} ({library.filter((b) => b.status === tab.value).length})
          </button>
        ))}
      </div>

      {library.length === 0 && (
        <div className="text-center py-20">
          <FaBookOpen className="text-coffee/30 dark:text-darktext-light/30 text-5xl mx-auto mb-4" />
          <p className="text-ink-light dark:text-darktext-light mb-4">You haven't added any books yet</p>
          <Link to="/search" className="text-coffee dark:text-gold hover:underline">
            Search for a book
          </Link>
        </div>
      )}

      {library.length > 0 && booksInTab.length === 0 && (
        <p className="text-ink-light dark:text-darktext-light text-center py-10">
          No books in this section yet
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {booksInTab.map((book) => (
          <div
            key={book.key}
            className="bg-paper dark:bg-darkcard rounded-lg shadow-book p-3 flex gap-3"
          >
            <img
             src={getCoverUrl(book.coverId, "M")}
             alt={book.title}
             onError={(e) => {
             e.target.onerror = null;
             e.target.src = "https://placehold.co/300x450/EDE1CF/5C3A21?text=No+Cover";
          }}
       className="w-full aspect-[2/3] object-cover group-hover:scale-[1.03] transition-transform duration-300"
       />

            <div className="flex flex-col flex-1 min-w-0">
              <Link
                to={`/book${book.key}`}
                className="font-serif font-semibold text-ink dark:text-darktext leading-snug line-clamp-2 hover:underline"
              >
                {book.title}
              </Link>
              <p className="text-sm text-ink-light dark:text-darktext-light line-clamp-1 mb-2">
                {book.author || "Unknown author"}
              </p>

              <select
                value={book.status}
                onChange={(e) => updateStatus(book.key, e.target.value)}
                className="text-xs border border-coffee/30 dark:border-darkborder rounded-full px-2 py-1 outline-none mb-2 bg-cream dark:bg-darkbg text-ink dark:text-darktext"
              >
                {TABS.map((tab) => (
                  <option key={tab.value} value={tab.value}>
                    {tab.label}
                  </option>
                ))}
              </select>

              <button
                onClick={() => removeBook(book.key)}
                className="text-xs text-maroon flex items-center gap-1 mt-auto self-start hover:underline"
              >
                <FaTrash size={10} /> Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}