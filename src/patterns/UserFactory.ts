import { Student, Teacher, User, UserRole } from "../models/User";

export class UserFactory {
  static createUser(role: UserRole, userId: string, name: string): User {
    switch (role) {
      case "student":
        return new Student(userId, name);
      case "teacher":
        return new Teacher(userId, name);
      default:
        throw new Error(`Unsupported role: ${String(role)}`);
    }
  }
}
