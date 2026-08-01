import { Link } from "react-router-dom";
import { FaStar, FaPlus, FaCheck } from "react-icons/fa";
import { getCoverUrl } from "../services/openLibraryApi";
import { useLibrary } from "../context/LibraryContext";

function getFakeRating(key) {
  let total = 0;
  for (let i = 0; i < key.length; i++) {
    total += key.charCodeAt(i);
  }
  const rating = 3 + (total % 20) / 10;
  return rating.toFixed(1);
}

export default function BookCard({ book }) {
  const { addBook, isInLibrary } = useLibrary();
  const saved = isInLibrary(book.key);
  const rating = getFakeRating(book.key);

  function handleAddClick(e) {
    e.preventDefault();
    addBook(book);
  }

  return (
    <Link
      to={`/book${book.key}`}
      className="group bg-paper dark:bg-darkcard rounded-lg shadow-book hover:shadow-book-hover transition-all duration-300 overflow-hidden flex flex-col"
    >
      <div className="relative">
        <img
             src={getCoverUrl(book.coverId, "M")}
             alt={book.title}
             onError={(e) => {
             e.target.onerror = null;
             e.target.src = "https://placehold.co/300x450/EDE1CF/5C3A21?text=No+Cover";
          }}
       className="w-full aspect-[2/3] object-cover group-hover:scale-[1.03] transition-transform duration-300"
       />
        {saved && (
          <span className="absolute top-2 right-2 bg-coffee text-cream text-xs px-2 py-1 rounded-full flex items-center gap-1">
            <FaCheck size={10} /> Saved
          </span>
        )}
      </div>

      <div className="p-3 flex flex-col flex-1">
        <h3 className="font-serif font-semibold text-ink dark:text-darktext leading-snug line-clamp-2">
          {book.title}
        </h3>
        <p className="text-sm text-ink-light dark:text-darktext-light mt-1 line-clamp-1">
          {book.author || "Unknown author"}
        </p>

        <div className="flex items-center justify-between mt-auto pt-3">
          <span className="flex items-center gap-1 text-gold text-sm">
            <FaStar /> {rating}
          </span>

          <button
            onClick={handleAddClick}
            disabled={saved}
            className="text-xs flex items-center gap-1 px-2 py-1 rounded-full border border-coffee dark:border-darkborder text-coffee dark:text-darktext hover:bg-coffee hover:text-cream dark:hover:bg-coffee dark:hover:text-cream disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
          >
            <FaPlus size={10} /> Add
          </button>
        </div>
      </div>
    </Link>
  );
}