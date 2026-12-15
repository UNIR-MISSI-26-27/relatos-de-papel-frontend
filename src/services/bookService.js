import { books } from "../data/books.js";

export const bookService = {
  async getAll() {
    return books;
  },
  async getById(id) {
    return books.find((book) => book.id === id) ?? null;
  },
};
