import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import documentRoutes from './routes/documentRoutes.js';
import { notFound, errorHandler } from './middleware/errorHandler.js';

dotenv.config();
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));
app.get('/api/health', (req, res) => res.json({ status: 'ok', message: 'Document Expiry Reminder API is running' }));
app.use('/api/documents', documentRoutes);
app.use(notFound);
app.use(errorHandler);

const port = process.env.PORT || 5000;
if (process.env.NODE_ENV !== 'test') {
  mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/document_expiry_reminder')
    .then(() => app.listen(port, () => console.log(`API running on port ${port}`)))
    .catch(err => { console.error('MongoDB connection failed:', err.message); process.exit(1); });
}
export default app;
