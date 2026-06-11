import db from '../db';
import { Book } from '@library/shared';
import { v4 as uuidv4 } from 'uuid';

export class BookService {
  static getAll(): Book[] {
    return db.prepare('SELECT * FROM books').all() as Book[];
  }

  static getById(id: string): Book | undefined {
    return db.prepare('SELECT * FROM books WHERE id = ?').get(id) as Book | undefined;
  }

  static search(query: string): Book[] {
    const searchTerm = `%${query}%`;
    return db.prepare('SELECT * FROM books WHERE title LIKE ? OR author LIKE ?').all(searchTerm, searchTerm) as Book[];
  }

  static create(bookData: Omit<Book, 'id' | 'available'>): Book {
    const id = uuidv4();
    const available = bookData.quantity;
    const newBook = { id, ...bookData, available };
    
    db.prepare(`
      INSERT INTO books (id, title, author, isbn, quantity, available)
      VALUES (@id, @title, @author, @isbn, @quantity, @available)
    `).run(newBook);
    
    return newBook;
  }

  static update(id: string, bookData: Partial<Omit<Book, 'id'>>): Book | undefined {
    const currentBook = this.getById(id);
    if (!currentBook) return undefined;

    const updatedBook = { ...currentBook, ...bookData };
    
    // Simple logic: if total quantity changes, we adjust available by the same delta
    if (bookData.quantity !== undefined) {
      const delta = bookData.quantity - currentBook.quantity;
      updatedBook.available = Math.max(0, currentBook.available + delta);
    }

    db.prepare(`
      UPDATE books 
      SET title = @title, author = @author, isbn = @isbn, quantity = @quantity, available = @available
      WHERE id = @id
    `).run(updatedBook);

    return updatedBook;
  }

  static delete(id: string): boolean {
    const result = db.prepare('DELETE FROM books WHERE id = ?').run(id);
    return result.changes > 0;
  }
}
