export type UserRole = "student" | "teacher";

export abstract class User {
  private readonly userId: string;
  private readonly name: string;
  private readonly notifications: string[] = [];

  constructor(userId: string, name: string) {
    this.userId = userId;
    this.name = name;
  }

  getUserId(): string {
    return this.userId;
  }

  getName(): string {
    return this.name;
  }

  getNotifications(): string[] {
    return [...this.notifications];
  }

  addNotification(message: string): void {
    this.notifications.push(message);
  }

  abstract getRole(): string;
  abstract getBorrowLimit(): number;
}

export class Student extends User {
  getRole(): string {
    return "Student";
  }

  getBorrowLimit(): number {
    return 3;
  }
}

export class Teacher extends User {
  getRole(): string {
    return "Teacher";
  }

  getBorrowLimit(): number {
    return 6;
  }
}
