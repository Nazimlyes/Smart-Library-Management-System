import { Book } from "../models/Book";
import { BorrowTransaction } from "../models/BorrowTransaction";
import { User } from "../models/User";
import { NotificationService } from "../patterns/NotificationService";

export class BorrowingSystem {
  private readonly transactions: BorrowTransaction[] = [];
  private nextId = 1;

  constructor(private readonly notificationService: NotificationService) {}

  borrowBook(user: User, book: Book, isOverdue = false): BorrowTransaction {
    if (!book.isAvailable()) {
      throw new Error(`Book '${book.getTitle()}' is currently unavailable.`);
    }
    const activeCount = this.getActiveTransactions(user.getUserId()).length;
    if (activeCount >= user.getBorrowLimit()) {
      throw new Error(`${user.getName()} has reached the borrow limit.`);
    }
    book.setAvailable(false);
    const tx = new BorrowTransaction(this.nextId++, user, book, isOverdue);
    this.transactions.push(tx);
    return tx;
  }

  returnBook(userId: string, bookId: string): BorrowTransaction {
    const tx = this.transactions.find(
      (item) =>
        !item.isReturned() &&
        item.getUser().getUserId() === userId &&
        item.getBook().getBookId() === bookId
    );
    if (!tx) {
      throw new Error("Active borrow record not found.");
    }
    tx.markReturned();
    return tx;
  }

  getActiveTransactions(userId?: string): BorrowTransaction[] {
    return this.transactions.filter(
      (item) => !item.isReturned() && (!userId || item.getUser().getUserId() === userId)
    );
  }

  setOverdue(userId: string, bookId: string, overdue = true): BorrowTransaction {
    const tx = this.transactions.find(
      (item) =>
        !item.isReturned() &&
        item.getUser().getUserId() === userId &&
        item.getBook().getBookId() === bookId
    );
    if (!tx) {
      throw new Error("Active borrow record not found.");
    }
    tx.setOverdue(overdue);
    if (overdue) {
      this.notificationService.notifyOverdue(tx.getUser(), tx.getBook());
    }
    return tx;
  }

  checkAndNotifyOverdue(): string[] {
    const alerts: string[] = [];
    for (const tx of this.transactions) {
      if (!tx.isReturned() && tx.isOverdue()) {
        alerts.push(this.notificationService.notifyOverdue(tx.getUser(), tx.getBook()));
      }
    }
    return alerts;
  }
}
