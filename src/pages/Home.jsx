import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBooksBySubject } from "../services/openLibraryApi";
import BookCard from "../components/BookCard";
import Loader from "../components/Loader";

const FEATURED_SUBJECTS = [
  { subject: "fiction", label: "Fiction" },
  { subject: "fantasy", label: "Fantasy" },
  { subject: "history", label: "History" },
];

function normalizeWork(work) {
  return {
    key: work.key,
    title: work.title,
    author: work.authors?.[0]?.name || "",
    coverId: work.cover_id,
  };
}

export default function Home() {
  const [sections, setSections] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeaturedBooks() {
      setLoading(true);
      const results = {};

      for (const item of FEATURED_SUBJECTS) {
        try {
          const works = await getBooksBySubject(item.subject, 8);
          results[item.subject] = works.map(normalizeWork);
        } catch (err) {
          results[item.subject] = [];
        }
      }

      setSections(results);
      setLoading(false);
    }

    loadFeaturedBooks();
  }, []);

  return (
    <div>
      <section className="bg-coffee dark:bg-darkcard text-cream">
        <div className="max-w-6xl mx-auto px-4 py-16 flex flex-col items-center text-center gap-4">
          <h1 className="font-serif text-3xl md:text-5xl font-bold">
            Your Personal Bookshelf
          </h1>
          <p className="text-cream/80 max-w-lg">
            Search for any book, explore its details, and save the ones you love to track your reading journey
          </p>
          <Link
            to="/search"
            className="bg-gold text-coffee-dark font-semibold px-6 py-2.5 rounded-full mt-2 hover:brightness-95 transition"
          >
            Start Searching
          </Link>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-10">
        {loading && <Loader />}

        {!loading &&
          FEATURED_SUBJECTS.map((item) => (
            <div key={item.subject} className="mb-12">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-xl md:text-2xl font-semibold text-ink dark:text-darktext">
                  {item.label}
                </h2>
                <Link
                  to={`/category/${item.subject}`}
                  className="text-sm text-coffee dark:text-gold hover:underline"
                >
                  View all
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {sections[item.subject]?.map((book) => (
                  <BookCard key={book.key} book={book} />
                ))}
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}