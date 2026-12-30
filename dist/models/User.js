"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Teacher = exports.Student = exports.User = void 0;
class User {
    userId;
    name;
    notifications = [];
    constructor(userId, name) {
        this.userId = userId;
        this.name = name;
    }
    getUserId() {
        return this.userId;
    }
    getName() {
        return this.name;
    }
    getNotifications() {
        return [...this.notifications];
    }
    addNotification(message) {
        this.notifications.push(message);
    }
}
exports.User = User;
class Student extends User {
    getRole() {
        return "Student";
    }
    getBorrowLimit() {
        return 3;
    }
}
exports.Student = Student;
class Teacher extends User {
    getRole() {
        return "Teacher";
    }
    getBorrowLimit() {
        return 6;
    }
}
exports.Teacher = Teacher;
