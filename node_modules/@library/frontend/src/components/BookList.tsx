import React from 'react';
import { Book } from '@library/shared';

interface BookListProps {
  books: Book[];
  onEdit: (book: Book) => void;
  onDelete: (id: string) => void;
}

const BookList: React.FC<BookListProps> = ({ books, onEdit, onDelete }) => {
  return (
    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
      <thead>
        <tr style={{ backgroundColor: '#f7fafc', borderBottom: '2px solid #edf2f7' }}>
          <th style={{ padding: '10px', textAlign: 'left' }}>Title</th>
          <th style={{ padding: '10px', textAlign: 'left' }}>Author</th>
          <th style={{ padding: '10px', textAlign: 'left' }}>ISBN</th>
          <th style={{ padding: '10px', textAlign: 'center' }}>Total</th>
          <th style={{ padding: '10px', textAlign: 'center' }}>Available</th>
          <th style={{ padding: '10px', textAlign: 'right' }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {books.map(book => (
          <tr key={book.id} style={{ borderBottom: '1px solid #edf2f7' }}>
            <td style={{ padding: '10px' }}>{book.title}</td>
            <td style={{ padding: '10px' }}>{book.author}</td>
            <td style={{ padding: '10px' }}>{book.isbn}</td>
            <td style={{ padding: '10px', textAlign: 'center' }}>{book.quantity}</td>
            <td style={{ padding: '10px', textAlign: 'center' }}>
              <span style={{ 
                color: book.available > 0 ? '#38a169' : '#e53e3e',
                fontWeight: 'bold'
              }}>
                {book.available}
              </span>
            </td>
            <td style={{ padding: '10px', textAlign: 'right' }}>
              <button onClick={() => onEdit(book)} style={{ marginRight: '5px', color: '#3182ce', background: 'none', border: 'none', cursor: 'pointer' }}>Edit</button>
              <button onClick={() => onDelete(book.id)} style={{ color: '#e53e3e', background: 'none', border: 'none', cursor: 'pointer' }}>Delete</button>
            </td>
          </tr>
        ))}
        {books.length === 0 && (
          <tr>
            <td colSpan={6} style={{ padding: '20px', textAlign: 'center', color: '#a0aec0' }}>No books found in catalog.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default BookList;
