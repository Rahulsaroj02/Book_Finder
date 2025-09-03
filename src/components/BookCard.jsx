const BookCard = ({ book, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(book)}
      className="border rounded-xl p-4 bg-white shadow-sm hover:shadow-md 
                 cursor-pointer transition transform hover:-translate-y-1"
    >

      {book.coverId ? (
        <img
          src={`https://covers.openlibrary.org/b/id/${book.coverId}-M.jpg`}
          alt={book.title}
          className="w-full h-64 object-cover rounded-md mb-4"
        />
      ) : (
        <div className="w-full h-64 bg-gray-200 flex items-center justify-center rounded-md mb-4">
          <span className="text-gray-500 text-sm">No Cover Available</span>
        </div>
      )}


        <div className="flex flex-col justify-between flex-1">
            <div>
            <h2 className="font-bold text-lg text-gray-800 mb-1 line-clamp-2">
                {book.title}
            </h2>

            <p className="text-sm text-gray-600 italic line-clamp-1">
                {book.author}
            </p>
            {book.first_publish_year && (
                <p className="text-xs text-gray-500 mt-1">
                First published: {book.first_publish_year}
                </p>
            )}
        </div>
        </div>
      <hr className="my-4 border-gray-300" /> 
    </div>
  );
};

export default BookCard;
