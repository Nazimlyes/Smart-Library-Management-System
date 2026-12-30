import { Book } from "./models/Book";
import { BorrowTransaction } from "./models/BorrowTransaction";
import { User, UserRole } from "./models/User";
import { NotificationService } from "./patterns/NotificationService";
import { BookManager } from "./subsystems/BookManager";
import { BorrowingSystem } from "./subsystems/BorrowingSystem";
import { UserManager } from "./subsystems/UserManager";

export class LibrarySystem {
  private static instance: LibrarySystem | null = null;
  readonly notificationService = new NotificationService();
  readonly userManager = new UserManager();
  readonly bookManager = new BookManager();
  readonly borrowingSystem = new BorrowingSystem(this.notificationService);

  private constructor() {}

  static getInstance(): LibrarySystem {
    if (!LibrarySystem.instance) {
      LibrarySystem.instance = new LibrarySystem();
    }
    return LibrarySystem.instance;
  }

  registerUser(role: UserRole, userId: string, name: string, subscribe = true): User {
    const user = this.userManager.addUser(role, userId, name);
    if (subscribe) {
      this.notificationService.subscribe(user);
    }
    return user;
  }

  addBook(bookId: string, title: string, author: string): Book {
    return this.bookManager.addBook(bookId, title, author);
  }

  borrowBook(userId: string, bookId: string, isOverdue = false): BorrowTransaction {
    const user = this.userManager.getUser(userId);
    const book = this.bookManager.getBook(bookId);
    return this.borrowingSystem.borrowBook(user, book, isOverdue);
  }

  returnBook(userId: string, bookId: string): BorrowTransaction {
    return this.borrowingSystem.returnBook(userId, bookId);
  }

  getBorrowedBooks(userId?: string): BorrowTransaction[] {
    return this.borrowingSystem.getActiveTransactions(userId);
  }

  markOverdue(userId: string, bookId: string, overdue = true): BorrowTransaction {
    return this.borrowingSystem.setOverdue(userId, bookId, overdue);
  }

  notifyOverdueUsers(): string[] {
    return this.borrowingSystem.checkAndNotifyOverdue();
  }
}
