import { Router } from 'express';
import { BookService } from '../services/bookService';

const router = Router();

router.get('/', (req, res) => {
  const query = req.query.q as string;
  if (query) {
    res.json(BookService.search(query));
  } else {
    res.json(BookService.getAll());
  }
});

router.get('/:id', (req, res) => {
  const book = BookService.getById(req.params.id);
  if (book) {
    res.json(book);
  } else {
    res.status(404).json({ message: 'Book not found' });
  }
});

router.post('/', (req, res) => {
  try {
    const book = BookService.create(req.body);
    res.status(201).json(book);
  } catch (error) {
    res.status(400).json({ message: 'Error creating book', error });
  }
});

router.put('/:id', (req, res) => {
  const book = BookService.update(req.params.id, req.body);
  if (book) {
    res.json(book);
  } else {
    res.status(404).json({ message: 'Book not found' });
  }
});

router.delete('/:id', (req, res) => {
  const success = BookService.delete(req.params.id);
  if (success) {
    res.status(204).send();
  } else {
    res.status(404).json({ message: 'Book not found' });
  }
});

export default router;
