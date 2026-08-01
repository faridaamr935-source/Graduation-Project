import { Link } from "react-router-dom";
import { FaBookOpen } from "react-icons/fa";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <FaBookOpen className="text-coffee/30 dark:text-darktext-light/30 text-6xl mx-auto mb-4" />
      <h1 className="font-serif text-4xl font-bold text-ink dark:text-darktext mb-2">404</h1>
      <p className="text-ink-light dark:text-darktext-light mb-6">
        The page you're looking for doesn't exist
      </p>
      <Link
        to="/"
        className="bg-coffee text-cream px-6 py-2.5 rounded-full hover:bg-coffee-dark transition"
      >
        Back to Home
      </Link>
    </div>
  );
}