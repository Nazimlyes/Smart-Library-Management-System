import { Book } from "../models/Book";
import { User } from "../models/User";

export class NotificationService {
  private readonly observers: User[] = [];

  subscribe(user: User): void {
    if (!this.observers.includes(user)) {
      this.observers.push(user);
    }
  }

  unsubscribe(user: User): void {
    const index = this.observers.indexOf(user);
    if (index !== -1) {
      this.observers.splice(index, 1);
    }
  }

  notifyOverdue(user: User, book: Book): string {
    const message = `Overdue alert: '${book.getTitle()}' is overdue.`;
    if (this.observers.includes(user)) {
      user.addNotification(message);
    }
    return message;
  }
}
