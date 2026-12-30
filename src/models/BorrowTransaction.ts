import { Book } from "./Book";
import { User } from "./User";

export class BorrowTransaction {
  private readonly transactionId: number;
  private readonly user: User;
  private readonly book: Book;
  private overdue: boolean;
  private returned = false;

  constructor(transactionId: number, user: User, book: Book, isOverdue = false) {
    this.transactionId = transactionId;
    this.user = user;
    this.book = book;
    this.overdue = isOverdue;
  }

  getTransactionId(): number {
    return this.transactionId;
  }

  getUser(): User {
    return this.user;
  }

  getBook(): Book {
    return this.book;
  }

  isOverdue(): boolean {
    return this.overdue;
  }

  setOverdue(value: boolean): void {
    this.overdue = value;
  }

  isReturned(): boolean {
    return this.returned;
  }

  markReturned(): void {
    this.returned = true;
    this.overdue = false;
    this.book.setAvailable(true);
  }
}
