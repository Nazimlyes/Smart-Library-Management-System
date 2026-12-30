export class Book {
  private readonly bookId: string;
  private readonly title: string;
  private readonly author: string;
  private available = true;

  constructor(bookId: string, title: string, author: string) {
    this.bookId = bookId;
    this.title = title;
    this.author = author;
  }

  getBookId(): string {
    return this.bookId;
  }

  getTitle(): string {
    return this.title;
  }

  getAuthor(): string {
    return this.author;
  }

  isAvailable(): boolean {
    return this.available;
  }

  setAvailable(value: boolean): void {
    this.available = value;
  }
}
