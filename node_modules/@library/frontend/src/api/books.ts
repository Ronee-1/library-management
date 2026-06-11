import { Book } from '@library/shared';

const API_BASE = '/api/books';

export const bookApi = {
  async getAll(): Promise<Book[]> {
    const res = await fetch(API_BASE);
    if (!res.ok) throw new Error('Failed to fetch books');
    return res.json();
  },

  async search(query: string): Promise<Book[]> {
    const res = await fetch(`${API_BASE}?q=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error('Failed to search books');
    return res.json();
  },

  async create(book: Omit<Book, 'id' | 'available'>): Promise<Book> {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book),
    });
    if (!res.ok) throw new Error('Failed to create book');
    return res.json();
  },

  async update(id: string, book: Partial<Book>): Promise<Book> {
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(book),
    });
    if (!res.ok) throw new Error('Failed to update book');
    return res.json();
  },

  async delete(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete book');
  }
};
