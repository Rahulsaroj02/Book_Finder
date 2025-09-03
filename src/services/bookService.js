// src/services/bookService.js

export const searchBooks = async (title) => {
  try {
    const response = await fetch(
      `https://openlibrary.org/search.json?title=${encodeURIComponent(title)}`
    );
    if (!response.ok) {
      throw new Error("Failed to fetch books");
    }
    const data = await response.json();

    // Return only the useful fields (title, author, cover id)
    return data.docs.map((book) => ({
      key: book.key,
      title: book.title,
      author: book.author_name ? book.author_name.join(", ") : "Unknown",
      coverId: book.cover_i,
    }));
  } catch (error) {
    console.error(error);
    throw error;
  }
};
