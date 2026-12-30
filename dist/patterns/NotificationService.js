"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationService = void 0;
class NotificationService {
    observers = [];
    subscribe(user) {
        if (!this.observers.includes(user)) {
            this.observers.push(user);
        }
    }
    unsubscribe(user) {
        const index = this.observers.indexOf(user);
        if (index !== -1) {
            this.observers.splice(index, 1);
        }
    }
    notifyOverdue(user, book) {
        const message = `Overdue alert: '${book.getTitle()}' is overdue.`;
        if (this.observers.includes(user)) {
            user.addNotification(message);
        }
        return message;
    }
}
exports.NotificationService = NotificationService;
