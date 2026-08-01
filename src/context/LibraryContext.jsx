import { createContext, useContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

const LibraryContext = createContext();
const STORAGE_KEY = "myLibraryBooks";

export function LibraryProvider({ children }) {
  const [library, setLibrary] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(library));
  }, [library]);

  function isInLibrary(bookKey) {
    return library.some((book) => book.key === bookKey);
  }

  function addBook(book, status = "want") {
    if (isInLibrary(book.key)) {
      toast.info("This book is already in your library");
      return;
    }
    setLibrary([...library, { ...book, status }]);
    toast.success("Book added to your library");
  }

  function removeBook(bookKey) {
    setLibrary(library.filter((book) => book.key !== bookKey));
    toast.info("Book removed from your library");
  }

  function updateStatus(bookKey, newStatus) {
    setLibrary(
      library.map((book) =>
        book.key === bookKey ? { ...book, status: newStatus } : book
      )
    );
  }

  const value = { library, addBook, removeBook, updateStatus, isInLibrary };

  return (
    <LibraryContext.Provider value={value}>
      {children}
    </LibraryContext.Provider>
  );
}

export function useLibrary() {
  return useContext(LibraryContext);
}