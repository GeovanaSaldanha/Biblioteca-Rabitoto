import { useState } from "react";
import { Button } from "@/components/ui/button";
import ActivityPanel from "./components/ActivityPanel";
import BookCard from "./components/BookCard";
import FilterBar from "./components/FilterBar";
import Header from "./components/Header";
import LoanPanel from "./components/LoanPanel";
import ReservationForm from "./components/ReservationForm";
import { eventBus } from "./lib/eventBus";
import { books, genres } from "./data/books";
function App() {
  const libraryName = "Biblioteca Rabitotó";
  const [selectedGenre, setSelectedGenre] = useState("Todos");
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const filteredBooks =
    selectedGenre === "Todos"
      ? books
      : books.filter((book) => book.genre === selectedGenre);
function handleBorrow(book) {
  if (!book.available) return;
  const alreadyBorrowed = borrowedBooks.some(
    (borrowedBook) => borrowedBook.id === book.id
  );
  if (alreadyBorrowed) return;
  setBorrowedBooks((currentBooks) => [
    ...currentBooks,
    book,
  ]);
  eventBus.emit("activity", `Livro emprestado: ${book.title}`);
}
 function handleReturn(bookId) {
  const returnedBook = borrowedBooks.find(
    (book) => book.id === bookId
  );
  if (!returnedBook) return;
  setBorrowedBooks((currentBooks) =>
    currentBooks.filter((book) => book.id !== bookId)
  );
  eventBus.emit(
    "activity",
    `Livro devolvido: ${returnedBook.title}`
  );
}
function handleGenreSelect(genre) {
  setSelectedGenre(genre);
  eventBus.emit(
    "activity",
    `Filtro selecionado: ${genre}`
  );
}
  function handleToggleTheme() {
    setIsDarkMode((currentMode) => !currentMode);
  }
  return (
    <div className={isDarkMode ? "dark" : ""}>
      <main className="min-h-screen bg-background p-8 font-sans text-foreground transition-colors">
        {}
         <Header
          libraryName = {libraryName}
          handleToggleTheme = {handleToggleTheme}
          isDarkMode = {isDarkMode}
          borrowedBooks = {borrowedBooks}
         />
        {}
        <h2 className="mb-4 text-2xl font-bold">
          Nosso catálogo
        </h2>
        <FilterBar
          genres={genres}
          selectedGenre={selectedGenre}
          onSelectGenre={handleGenreSelect}
        />
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onBorrow={handleBorrow}
              isBorrowed={borrowedBooks.some(
                (borrowedBook) => borrowedBook.id === book.id
              )}
            />
          ))}
        </ul>
        {}
        <LoanPanel
          borrowedBooks={borrowedBooks}
          onReturn={handleReturn}
        />
        {}
        <ReservationForm />
        <ActivityPanel />
      </main>
    </div>
  );
}
export default App;