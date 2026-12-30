"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Book = void 0;
class Book {
    bookId;
    title;
    author;
    available = true;
    constructor(bookId, title, author) {
        this.bookId = bookId;
        this.title = title;
        this.author = author;
    }
    getBookId() {
        return this.bookId;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    isAvailable() {
        return this.available;
    }
    setAvailable(value) {
        this.available = value;
    }
}
exports.Book = Book;
