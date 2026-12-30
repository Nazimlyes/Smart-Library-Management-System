import { User, UserRole } from "../models/User";
import { UserFactory } from "../patterns/UserFactory";

export class UserManager {
  private readonly users = new Map<string, User>();

  addUser(role: UserRole, userId: string, name: string): User {
    if (this.users.has(userId)) {
      throw new Error(`User ID '${userId}' already exists.`);
    }
    const user = UserFactory.createUser(role, userId, name);
    this.users.set(userId, user);
    return user;
  }

  getUser(userId: string): User {
    const user = this.users.get(userId);
    if (!user) {
      throw new Error(`User '${userId}' not found.`);
    }
    return user;
  }

  listUsers(): User[] {
    return Array.from(this.users.values());
  }
}
