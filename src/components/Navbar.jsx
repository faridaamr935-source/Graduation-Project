import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBookOpen, FaSearch, FaBars, FaTimes, FaMoon, FaSun } from "react-icons/fa";
import { useTheme } from "../context/ThemeContext";

export default function Navbar() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { darkMode, toggleDarkMode } = useTheme();

  function handleSearchSubmit(e) {
    e.preventDefault();
    if (query.trim() === "") return;
    navigate(`/search?q=${query}`);
    setQuery("");
    setMenuOpen(false);
  }

  const links = [
    { to: "/", label: "Home" },
    { to: "/search", label: "Search" },
    { to: "/my-library", label: "My Library" },
  ];

  return (
    <nav className="bg-coffee-dark dark:bg-darkcard text-cream sticky top-0 z-50 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-2 font-serif text-xl font-bold">
          <FaBookOpen className="text-gold" />
          Bookish
        </Link>

        <form
          onSubmit={handleSearchSubmit}
          className="hidden md:flex items-center flex-1 max-w-md bg-cream/10 rounded-full px-3 py-1.5"
        >
          <FaSearch className="text-cream/60 mr-2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for a book or author..."
            className="bg-transparent outline-none text-sm w-full placeholder:text-cream/50"
          />
        </form>

        <div className="hidden md:flex items-center gap-6">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm hover:text-gold transition-colors"
            >
              {link.label}
            </Link>
          ))}

          <button
            onClick={toggleDarkMode}
            className="text-lg hover:text-gold transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <button onClick={toggleDarkMode} className="text-lg" aria-label="Toggle dark mode">
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
          <button onClick={() => setMenuOpen(!menuOpen)} className="text-xl">
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-3">
          <form onSubmit={handleSearchSubmit} className="flex items-center bg-cream/10 rounded-full px-3 py-1.5">
            <FaSearch className="text-cream/60 mr-2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for a book or author..."
              className="bg-transparent outline-none text-sm w-full placeholder:text-cream/50"
            />
          </form>
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMenuOpen(false)}
              className="text-sm hover:text-gold transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}