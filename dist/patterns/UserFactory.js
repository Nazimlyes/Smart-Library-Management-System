"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserFactory = void 0;
const User_1 = require("../models/User");
class UserFactory {
    static createUser(role, userId, name) {
        switch (role) {
            case "student":
                return new User_1.Student(userId, name);
            case "teacher":
                return new User_1.Teacher(userId, name);
            default:
                throw new Error(`Unsupported role: ${String(role)}`);
        }
    }
}
exports.UserFactory = UserFactory;
