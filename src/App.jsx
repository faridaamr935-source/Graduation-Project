import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { LibraryProvider } from "./context/LibraryContext";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Search from "./pages/Search";
import Category from "./pages/Category";
import BookDetails from "./pages/BookDetails";
import MyLibrary from "./pages/MyLibrary";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <ThemeProvider>
      <LibraryProvider>
        <BrowserRouter>
          <div className="min-h-screen flex flex-col bg-cream dark:bg-darkbg transition-colors">
            <Navbar />

            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/search" element={<Search />} />
                <Route path="/category/:subject" element={<Category />} />
                <Route path="/book/works/:id" element={<BookDetails />} />
                <Route path="/my-library" element={<MyLibrary />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>

            <Footer />
          </div>

          <ToastContainer position="bottom-right" autoClose={2000} />
        </BrowserRouter>
      </LibraryProvider>
    </ThemeProvider>
  );
}

export default App;