import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getBooksBySubject } from "../services/openLibraryApi";
import BookCard from "../components/BookCard";
import Loader from "../components/Loader";

const SUBJECT_LABELS = {
  fiction: "Fiction",
  fantasy: "Fantasy",
  history: "History",
  romance: "Romance",
  mystery: "Mystery",
  biography: "Biography",
  poetry: "Poetry",
  science: "Science",
};

function normalizeWork(work) {
  return {
    key: work.key,
    title: work.title,
    author: work.authors?.[0]?.name || "",
    coverId: work.cover_id,
  };
}

export default function Category() {
  const { subject } = useParams();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadBooks() {
      setLoading(true);
      try {
        const works = await getBooksBySubject(subject, 24);
        setBooks(works.map(normalizeWork));
      } catch (err) {
        setBooks([]);
      }
      setLoading(false);
    }

    loadBooks();
  }, [subject]);

  const label = SUBJECT_LABELS[subject] || subject;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center gap-2 text-sm text-ink-light dark:text-darktext-light mb-2">
        <Link to="/" className="hover:underline">Home</Link>
        <span>/</span>
        <span>{label}</span>
      </div>

      <h1 className="font-serif text-2xl md:text-3xl font-semibold text-ink dark:text-darktext mb-8">
        {label}
      </h1>

      {loading && <Loader />}

      {!loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {books.map((book) => (
            <BookCard key={book.key} book={book} />
          ))}
        </div>
      )}

      <div className="flex flex-wrap gap-2 mt-12">
        {Object.entries(SUBJECT_LABELS).map(([key, value]) => (
          <Link
            key={key}
            to={`/category/${key}`}
            className={`text-sm px-3 py-1.5 rounded-full border ${
              key === subject
                ? "bg-coffee text-cream border-coffee"
                : "border-coffee/30 dark:border-darkborder text-coffee dark:text-darktext-light hover:bg-coffee/10"
            }`}
          >
            {value}
          </Link>
        ))}
      </div>
    </div>
  );
}