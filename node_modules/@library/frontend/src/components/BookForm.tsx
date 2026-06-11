import React, { useState, useEffect } from 'react';
import { Book } from '@library/shared';

interface BookFormProps {
  book?: Book;
  onSubmit: (data: Omit<Book, 'id' | 'available'>) => void;
  onCancel: () => void;
}

const BookForm: React.FC<BookFormProps> = ({ book, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    quantity: 1,
  });

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title,
        author: book.author,
        isbn: book.isbn,
        quantity: book.quantity,
      });
    }
  }, [book]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'quantity' ? parseInt(value) || 0 : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', border: '1px solid #ddd', padding: '15px', borderRadius: '8px' }}>
      <h3>{book ? 'Edit Book' : 'Add New Book'}</h3>
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block' }}>Title:</label>
        <input name="title" value={formData.title} onChange={handleChange} required style={{ width: '100%' }} />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block' }}>Author:</label>
        <input name="author" value={formData.author} onChange={handleChange} required style={{ width: '100%' }} />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block' }}>ISBN:</label>
        <input name="isbn" value={formData.isbn} onChange={handleChange} required style={{ width: '100%' }} />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <label style={{ display: 'block' }}>Quantity:</label>
        <input type="number" name="quantity" value={formData.quantity} onChange={handleChange} min="1" required />
      </div>
      <button type="submit" style={{ marginRight: '10px', padding: '5px 15px', backgroundColor: '#4299e1', color: 'white', border: 'none', borderRadius: '4px' }}>
        {book ? 'Update' : 'Add'}
      </button>
      <button type="button" onClick={onCancel} style={{ padding: '5px 15px', backgroundColor: '#cbd5e0', border: 'none', borderRadius: '4px' }}>
        Cancel
      </button>
    </form>
  );
};

export default BookForm;
