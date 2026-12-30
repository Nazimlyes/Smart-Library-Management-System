"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BorrowingSystem = void 0;
const BorrowTransaction_1 = require("../models/BorrowTransaction");
class BorrowingSystem {
    notificationService;
    transactions = [];
    nextId = 1;
    constructor(notificationService) {
        this.notificationService = notificationService;
    }
    borrowBook(user, book, isOverdue = false) {
        if (!book.isAvailable()) {
            throw new Error(`Book '${book.getTitle()}' is currently unavailable.`);
        }
        const activeCount = this.getActiveTransactions(user.getUserId()).length;
        if (activeCount >= user.getBorrowLimit()) {
            throw new Error(`${user.getName()} has reached the borrow limit.`);
        }
        book.setAvailable(false);
        const tx = new BorrowTransaction_1.BorrowTransaction(this.nextId++, user, book, isOverdue);
        this.transactions.push(tx);
        return tx;
    }
    returnBook(userId, bookId) {
        const tx = this.transactions.find((item) => !item.isReturned() &&
            item.getUser().getUserId() === userId &&
            item.getBook().getBookId() === bookId);
        if (!tx) {
            throw new Error("Active borrow record not found.");
        }
        tx.markReturned();
        return tx;
    }
    getActiveTransactions(userId) {
        return this.transactions.filter((item) => !item.isReturned() && (!userId || item.getUser().getUserId() === userId));
    }
    setOverdue(userId, bookId, overdue = true) {
        const tx = this.transactions.find((item) => !item.isReturned() &&
            item.getUser().getUserId() === userId &&
            item.getBook().getBookId() === bookId);
        if (!tx) {
            throw new Error("Active borrow record not found.");
        }
        tx.setOverdue(overdue);
        if (overdue) {
            this.notificationService.notifyOverdue(tx.getUser(), tx.getBook());
        }
        return tx;
    }
    checkAndNotifyOverdue() {
        const alerts = [];
        for (const tx of this.transactions) {
            if (!tx.isReturned() && tx.isOverdue()) {
                alerts.push(this.notificationService.notifyOverdue(tx.getUser(), tx.getBook()));
            }
        }
        return alerts;
    }
}
exports.BorrowingSystem = BorrowingSystem;
