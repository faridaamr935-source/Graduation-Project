#  Bookish – Personal Book Library

Bookish is a React web app that lets you search for books, browse them by category, view full details about each one, and save the ones you like to your own personal library ("My Library") sorted by reading status (Want to Read / Reading / Finished).

This project was built as a graduation project. It uses the free [Open Library API](https://openlibrary.org/developers/api) for all book data — no API key required.

---

## Features

-  **Home page** with featured book categories (Fiction, Fantasy, History)
-  **Search** for any book by title or author
-  **Category pages** to browse books by subject
-  **Book details page** with cover, description, author, and subjects/tags
-  **My Library** — save books and track them as "Want to Read", "Reading", or "Finished"
-  Library data is saved in the browser's `localStorage`, so it stays after refreshing
-  Fully **responsive** design (mobile, tablet, desktop)
-  Warm "cozy library" theme with a serif display font and a brown/cream/gold color palette

---

## Tech Stack

| Tool | Why |
|---|---|
| [React](https://react.dev/) | Building the UI with components |
| [Vite](https://vitejs.dev/) | Fast dev server and build tool |
| [React Router](https://reactrouter.com/) | Client-side routing between pages |
| [Tailwind CSS](https://tailwindcss.com/) | Styling and responsive layout |
| [Axios](https://axios-http.com/) | Calling the Open Library API |
| [React Icons](https://react-icons.github.io/react-icons/) | Icons used across the UI |
| [React Toastify](https://fkhadra.github.io/react-toastify/) | Toast notifications (add/remove book, etc.) |
| [Open Library API](https://openlibrary.org/developers/api) | Free book data (search, subjects, details, covers) |

---

## Project Structure

```
src/
├── components/
│   ├── Navbar.jsx        # top navigation bar with search + links
│   ├── Footer.jsx        # site footer
│   ├── BookCard.jsx      # reusable card used in Home / Search / Category pages
│   └── Loader.jsx        # loading spinner shown while fetching data
├── pages/
│   ├── Home.jsx          # landing page with featured categories
│   ├── Search.jsx        # search page (reads query from the URL)
│   ├── Category.jsx      # books filtered by one subject
│   ├── BookDetails.jsx   # full details of a single book
│   ├── MyLibrary.jsx     # user's saved books, grouped by status
│   └── NotFound.jsx      # 404 page
├── context/
│   └── LibraryContext.jsx # global state for saved books (uses localStorage)
├── services/
│   └── openLibraryApi.js  # all functions that call the Open Library API
├── App.jsx                # routes + providers
├── main.jsx                # app entry point
└── index.css                # Tailwind + global styles/fonts
```

---

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/search?q=...` | Search results |
| `/category/:subject` | Books in a specific category |
| `/book/works/:id` | Book details page |
| `/my-library` | User's saved books |
| `*` | 404 Not Found |

---

## API Reference (Open Library)

| Endpoint | Used for |
|---|---|
| `GET /search.json?q={query}` | Searching books by title/author |
| `GET /subjects/{subject}.json` | Getting books by category |
| `GET /works/{id}.json` | Getting a single book's details |
| `GET /authors/{id}.json` | Getting an author's name |
| `https://covers.openlibrary.org/b/id/{cover_id}-{size}.jpg` | Book cover images |

No API key is needed for any of these.

---

## Design

- **Colors:** cream background (`#FAF3E7`), coffee brown primary (`#5C3A21`), maroon and gold accents
- **Fonts:** `Playfair Display` (serif) for headings/titles, `Nunito Sans` for body text
- **Layout:** responsive card grid (2 columns on mobile → 4 columns on desktop)

---

## Getting Started

```bash
# 1. clone the repo
git clone <repo-url>
cd book-library

# 2. install dependencies
npm install

# 3. run the dev server
npm run dev
```

The app will run at `http://localhost:5173`

To build for production:
```bash
npm run build
```

---
## Screenshots

| Page | Screenshot |
|---|---|
| Home | ![Home page](./screenshots/Home.png) |
| Search | ![Search page](./screenshots/Search.png) |
| Category | ![Category page](./screenshots/Category.png) |
| Book Details | ![Book details page](./screenshots/BookDetails.png) |
| My Library | ![My library page](./screenshots/Library.png) |
| Mobile view | ![Mobile view](./screenshots/MobileView.png) |
| Dark mode | ![Dark mode view](./screenshots/DarkModeView.png) |