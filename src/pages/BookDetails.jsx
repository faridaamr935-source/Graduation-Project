import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import { FaPlus, FaCheck, FaStar } from "react-icons/fa";
import { getBookDetails, getCoverUrl } from "../services/openLibraryApi";
import { useLibrary } from "../context/LibraryContext";
import Loader from "../components/Loader";

export default function BookDetails() {
  const { id } = useParams();
  const workKey = `/works/${id}`;

  const [book, setBook] = useState(null);
  const [authorName, setAuthorName] = useState("");
  const [loading, setLoading] = useState(true);

  const { addBook, isInLibrary } = useLibrary();

  useEffect(() => {
    async function loadBook() {
      setLoading(true);
      try {
        const data = await getBookDetails(workKey);
        setBook(data);

        const authorKey = data.authors?.[0]?.author?.key;
        if (authorKey) {
          const res = await axios.get(`https://openlibrary.org${authorKey}.json`);
          setAuthorName(res.data.name);
        }
      } catch (err) {
        setBook(null);
      }
      setLoading(false);
    }

    loadBook();
    window.scrollTo(0, 0);
  }, [workKey]);

  if (loading) return <Loader />;

  if (!book) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-ink-light dark:text-darktext-light">Couldn't load this book</p>
        <Link to="/" className="text-coffee dark:text-gold hover:underline">Back to Home</Link>
      </div>
    );
  }

  const description =
    typeof book.description === "string"
      ? book.description
      : book.description?.value || "No description available for this book.";

  const coverId = book.covers?.[0];
  const saved = isInLibrary(workKey);

  function handleAddToLibrary() {
    addBook({
      key: workKey,
      title: book.title,
      author: authorName,
      coverId: coverId,
    });
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="grid md:grid-cols-[280px_1fr] gap-8">
        <img
             src={getCoverUrl(book.coverId, "M")}
             alt={book.title}
             onError={(e) => {
             e.target.onerror = null;
             e.target.src = "https://placehold.co/300x450/EDE1CF/5C3A21?text=No+Cover";
          }}
       className="w-full aspect-[2/3] object-cover group-hover:scale-[1.03] transition-transform duration-300"
       />

        <div>
          <h1 className="font-serif text-3xl font-bold text-ink dark:text-darktext mb-2">
            {book.title}
          </h1>

          {authorName && (
            <p className="text-ink-light dark:text-darktext-light mb-4">by {authorName}</p>
          )}

          <div className="flex items-center gap-1 text-gold mb-6">
            <FaStar /> <FaStar /> <FaStar /> <FaStar />
            <span className="text-ink-light dark:text-darktext-light text-sm ml-1">(reader rating)</span>
          </div>

          <p className="text-ink dark:text-darktext-light leading-relaxed mb-6 whitespace-pre-line">
            {description}
          </p>

          {book.subjects && (
            <div className="flex flex-wrap gap-2 mb-8">
              {book.subjects.slice(0, 6).map((subject) => (
                <span
                  key={subject}
                  className="text-xs bg-cream dark:bg-darkcard border border-coffee/20 dark:border-darkborder text-coffee dark:text-darktext-light px-3 py-1 rounded-full"
                >
                  {subject}
                </span>
              ))}
            </div>
          )}

          <button
            onClick={handleAddToLibrary}
            disabled={saved}
            className="flex items-center gap-2 bg-coffee text-cream px-6 py-2.5 rounded-full hover:bg-coffee-dark disabled:opacity-50 disabled:hover:bg-coffee transition"
          >
            {saved ? <FaCheck /> : <FaPlus />}
            {saved ? "Already in your library" : "Add to My Library"}
          </button>
        </div>
      </div>
    </div>
  );
}