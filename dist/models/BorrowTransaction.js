"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BorrowTransaction = void 0;
class BorrowTransaction {
    transactionId;
    user;
    book;
    overdue;
    returned = false;
    constructor(transactionId, user, book, isOverdue = false) {
        this.transactionId = transactionId;
        this.user = user;
        this.book = book;
        this.overdue = isOverdue;
    }
    getTransactionId() {
        return this.transactionId;
    }
    getUser() {
        return this.user;
    }
    getBook() {
        return this.book;
    }
    isOverdue() {
        return this.overdue;
    }
    setOverdue(value) {
        this.overdue = value;
    }
    isReturned() {
        return this.returned;
    }
    markReturned() {
        this.returned = true;
        this.overdue = false;
        this.book.setAvailable(true);
    }
}
exports.BorrowTransaction = BorrowTransaction;
