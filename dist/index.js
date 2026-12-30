"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const LibrarySystem_1 = require("./LibrarySystem");
function main() {
    const library = LibrarySystem_1.LibrarySystem.getInstance();
    const alice = library.registerUser("student", "U1", "Alice");
    const bob = library.registerUser("teacher", "U2", "Bob");
    library.addBook("B1", "Clean Architecture", "Robert C. Martin");
    library.addBook("B2", "Design Patterns", "Erich Gamma");
    library.addBook("B3", "Refactoring", "Martin Fowler");
    library.borrowBook("U1", "B1", true);
    library.borrowBook("U2", "B2");
    console.log("Borrowed books:");
    for (const tx of library.getBorrowedBooks()) {
        console.log(`- ${tx.getBook().getTitle()} borrowed by ${tx.getUser().getName()} (overdue=${tx.isOverdue()})`);
    }
    library.notifyOverdueUsers();
    console.log("Alice notifications:", alice.getNotifications());
    console.log("Bob notifications:", bob.getNotifications());
    library.returnBook("U1", "B1");
    console.log("Borrowed books after return:");
    for (const tx of library.getBorrowedBooks()) {
        console.log(`- ${tx.getBook().getTitle()} borrowed by ${tx.getUser().getName()}`);
    }
}
main();
