import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDb } from './db';
import bookRoutes from './routes/bookRoutes';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Initialize database
initDb();

app.use('/api/books', bookRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Library Management API is running' });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
