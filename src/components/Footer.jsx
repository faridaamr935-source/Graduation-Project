import { FaBookOpen } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-coffee-dark dark:bg-darkcard text-cream/70 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-6 flex flex-col md:flex-row items-center justify-between gap-2 text-sm">
        <p className="flex items-center gap-2">
          <FaBookOpen className="text-gold" /> Bookish
        </p>
        <p>Find it. Read it. Track it.</p>
      </div>
    </footer>
  );
}