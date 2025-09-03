// src/components/BookList.jsx
import BookCard from "./BookCard";

const BookList = ({ books, onSelect }) => {
  if (books.length === 0) {
    return null; // don’t render if no results
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-6">
      {books.map((book) => (
        <BookCard key={book.key} book={book} onSelect={onSelect} />
      ))}
    </div>
  );
};

export default BookList;
