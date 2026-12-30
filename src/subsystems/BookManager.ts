import { Book } from "../models/Book";

export class BookManager {
  private readonly books = new Map<string, Book>();

  addBook(bookId: string, title: string, author: string): Book {
    if (this.books.has(bookId)) {
      throw new Error(`Book ID '${bookId}' already exists.`);
    }
    const book = new Book(bookId, title, author);
    this.books.set(bookId, book);
    return book;
  }

  getBook(bookId: string): Book {
    const book = this.books.get(bookId);
    if (!book) {
      throw new Error(`Book '${bookId}' not found.`);
    }
    return book;
  }

  listBooks(): Book[] {
    return Array.from(this.books.values());
  }
}
