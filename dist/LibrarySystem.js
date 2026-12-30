"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LibrarySystem = void 0;
const NotificationService_1 = require("./patterns/NotificationService");
const BookManager_1 = require("./subsystems/BookManager");
const BorrowingSystem_1 = require("./subsystems/BorrowingSystem");
const UserManager_1 = require("./subsystems/UserManager");
class LibrarySystem {
    static instance = null;
    notificationService = new NotificationService_1.NotificationService();
    userManager = new UserManager_1.UserManager();
    bookManager = new BookManager_1.BookManager();
    borrowingSystem = new BorrowingSystem_1.BorrowingSystem(this.notificationService);
    constructor() { }
    static getInstance() {
        if (!LibrarySystem.instance) {
            LibrarySystem.instance = new LibrarySystem();
        }
        return LibrarySystem.instance;
    }
    registerUser(role, userId, name, subscribe = true) {
        const user = this.userManager.addUser(role, userId, name);
        if (subscribe) {
            this.notificationService.subscribe(user);
        }
        return user;
    }
    addBook(bookId, title, author) {
        return this.bookManager.addBook(bookId, title, author);
    }
    borrowBook(userId, bookId, isOverdue = false) {
        const user = this.userManager.getUser(userId);
        const book = this.bookManager.getBook(bookId);
        return this.borrowingSystem.borrowBook(user, book, isOverdue);
    }
    returnBook(userId, bookId) {
        return this.borrowingSystem.returnBook(userId, bookId);
    }
    getBorrowedBooks(userId) {
        return this.borrowingSystem.getActiveTransactions(userId);
    }
    markOverdue(userId, bookId, overdue = true) {
        return this.borrowingSystem.setOverdue(userId, bookId, overdue);
    }
    notifyOverdueUsers() {
        return this.borrowingSystem.checkAndNotifyOverdue();
    }
}
exports.LibrarySystem = LibrarySystem;
