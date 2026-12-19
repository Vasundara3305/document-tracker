import express from 'express';
import Document from '../models/Document.js';

const router = express.Router();
const asyncRoute = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

router.get('/', asyncRoute(async (req, res) => {
  const { search = '', category = '', status = '' } = req.query;
  const filter = {};
  if (category) filter.category = category;
  if (search) filter.$or = [
    { title: { $regex: search, $options: 'i' } },
    { documentNumber: { $regex: search, $options: 'i' } }
  ];
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const soon = new Date(today); soon.setDate(soon.getDate() + 30);
  if (status === 'expired') filter.expiryDate = { $lt: today };
  if (status === 'upcoming') filter.expiryDate = { $gte: today, $lte: soon };
  if (status === 'valid') filter.expiryDate = { $gt: soon };
  const documents = await Document.find(filter).sort({ expiryDate: 1 });
  res.json(documents);
}));

router.get('/summary', asyncRoute(async (req, res) => {
  const docs = await Document.find();
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const soon = new Date(today); soon.setDate(soon.getDate() + 30);
  res.json({ total: docs.length, expired: docs.filter(d => d.expiryDate < today).length,
    upcoming: docs.filter(d => d.expiryDate >= today && d.expiryDate <= soon).length,
    valid: docs.filter(d => d.expiryDate > soon).length });
}));

router.post('/', asyncRoute(async (req, res) => {
  const doc = await Document.create(req.body);
  res.status(201).json(doc);
}));

router.put('/:id', asyncRoute(async (req, res) => {
  const doc = await Document.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!doc) return res.status(404).json({ message: 'Document not found' });
  res.json(doc);
}));

router.delete('/:id', asyncRoute(async (req, res) => {
  const doc = await Document.findByIdAndDelete(req.params.id);
  if (!doc) return res.status(404).json({ message: 'Document not found' });
  res.json({ message: 'Document deleted successfully' });
}));

export default router;
