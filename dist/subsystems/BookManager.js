"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookManager = void 0;
const Book_1 = require("../models/Book");
class BookManager {
    books = new Map();
    addBook(bookId, title, author) {
        if (this.books.has(bookId)) {
            throw new Error(`Book ID '${bookId}' already exists.`);
        }
        const book = new Book_1.Book(bookId, title, author);
        this.books.set(bookId, book);
        return book;
    }
    getBook(bookId) {
        const book = this.books.get(bookId);
        if (!book) {
            throw new Error(`Book '${bookId}' not found.`);
        }
        return book;
    }
    listBooks() {
        return Array.from(this.books.values());
    }
}
exports.BookManager = BookManager;
