import BookCard from "./BookCard";
function BookGrid({
  books,
  borrowedBooks,
  onBorrow,
}) {
  return (
    <section className="mt-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
        {books.map((book) => {
          const isBorrowed = borrowedBooks.some(
            (borrowedBook) => borrowedBook.id === book.id
          );
          return (
            <BookCard
              key={book.id}
              book={book}
              onBorrow={onBorrow}
              isBorrowed={isBorrowed}
            />
          );
        })}
      </div>
    </section>
  );
}
export default BookGrid;