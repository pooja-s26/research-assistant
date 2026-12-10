import express from 'express';
import { searchPapers, getPaperById } from '../services/semanticScholar.js';

const router = express.Router();

/**
 * GET /api/search?q=...&limit=10&offset=0&yearFrom=2020&yearTo=2024&fields=...
 * Search for research papers via Semantic Scholar
 */
router.get('/', async (req, res, next) => {
  try {
    const {
      q,
      limit = 10,
      offset = 0,
      yearFrom,
      yearTo,
      fields,
    } = req.query;

    if (!q || q.trim().length < 2) {
      return res.status(400).json({ error: 'Query parameter "q" must be at least 2 characters.' });
    }

    const fieldsOfStudy = fields ? fields.split(',').map((f) => f.trim()) : [];

    const result = await searchPapers({
      query: q.trim(),
      limit: Math.min(Number(limit), 25),
      offset: Number(offset),
      yearFrom: yearFrom ? Number(yearFrom) : undefined,
      yearTo: yearTo ? Number(yearTo) : undefined,
      fieldsOfStudy,
    });

    res.json(result);
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/search/:paperId
 * Get a single paper by its Semantic Scholar ID
 */
router.get('/:paperId', async (req, res, next) => {
  try {
    const { paperId } = req.params;
    const paper = await getPaperById(paperId);
    if (!paper) {
      return res.status(404).json({ error: 'Paper not found.' });
    }
    res.json(paper);
  } catch (err) {
    if (err.response?.status === 404) {
      return res.status(404).json({ error: 'Paper not found.' });
    }
    next(err);
  }
});

export default router;
