import { useEffect, useState } from 'react'
import { Book } from '@library/shared'
import { bookApi } from './api/books'
import BookList from './components/BookList'
import BookForm from './components/BookForm'

function App() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [editingBook, setEditingBook] = useState<Book | undefined>()
  const [searchQuery, setSearchQuery] = useState('')

  const fetchBooks = async () => {
    try {
      setLoading(true)
      const data = searchQuery 
        ? await bookApi.search(searchQuery)
        : await bookApi.getAll()
      setBooks(data)
      setError(null)
    } catch (err) {
      setError('Failed to load books')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [searchQuery])

  const handleAddBook = async (data: Omit<Book, 'id' | 'available'>) => {
    try {
      await bookApi.create(data)
      setShowForm(false)
      fetchBooks()
    } catch (err) {
      alert('Error adding book')
    }
  }

  const handleUpdateBook = async (data: Omit<Book, 'id' | 'available'>) => {
    if (!editingBook) return
    try {
      await bookApi.update(editingBook.id, data)
      setEditingBook(undefined)
      setShowForm(false)
      fetchBooks()
    } catch (err) {
      alert('Error updating book')
    }
  }

  const handleDeleteBook = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this book?')) return
    try {
      await bookApi.delete(id)
      fetchBooks()
    } catch (err) {
      alert('Error deleting book')
    }
  }

  const startEdit = (book: Book) => {
    setEditingBook(book)
    setShowForm(true)
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Library Management System</h1>
        <button 
          onClick={() => { setShowForm(true); setEditingBook(undefined); }}
          style={{ padding: '10px 20px', backgroundColor: '#48bb78', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
        >
          Add New Book
        </button>
      </header>

      <div style={{ marginBottom: '20px' }}>
        <input 
          type="text" 
          placeholder="Search books by title or author..." 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: '100%', padding: '12px', borderRadius: '4px', border: '1px solid #cbd5e0' }}
        />
      </div>

      {showForm && (
        <BookForm 
          book={editingBook}
          onSubmit={editingBook ? handleUpdateBook : handleAddBook}
          onCancel={() => { setShowForm(false); setEditingBook(undefined); }}
        />
      )}

      {loading ? (
        <p>Loading catalog...</p>
      ) : error ? (
        <p style={{ color: '#e53e3e' }}>{error}</p>
      ) : (
        <BookList 
          books={books} 
          onEdit={startEdit} 
          onDelete={handleDeleteBook} 
        />
      )}
    </div>
  )
}

export default App
