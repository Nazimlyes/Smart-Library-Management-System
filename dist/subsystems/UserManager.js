"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserManager = void 0;
const UserFactory_1 = require("../patterns/UserFactory");
class UserManager {
    users = new Map();
    addUser(role, userId, name) {
        if (this.users.has(userId)) {
            throw new Error(`User ID '${userId}' already exists.`);
        }
        const user = UserFactory_1.UserFactory.createUser(role, userId, name);
        this.users.set(userId, user);
        return user;
    }
    getUser(userId) {
        const user = this.users.get(userId);
        if (!user) {
            throw new Error(`User '${userId}' not found.`);
        }
        return user;
    }
    listUsers() {
        return Array.from(this.users.values());
    }
}
exports.UserManager = UserManager;
