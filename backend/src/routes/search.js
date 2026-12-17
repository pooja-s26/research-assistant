import express from 'express';
import { searchPapers, getPaperById } from '../services/semanticScholar.js';

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const { q, limit = 10, offset = 0, yearFrom, yearTo, fields } = req.query;

    if (!q || q.trim().length < 2) {
      return res.status(400).json({ error: 'Query must be at least 2 characters.' });
    }

    const fieldsOfStudy = fields ? fields.split(',').map((f) => f.trim()).filter(Boolean) : [];

    const result = await searchPapers({
      query: q.trim(),
      limit: Math.min(Number(limit) || 10, 25),
      offset: Number(offset) || 0,
      yearFrom: yearFrom ? Number(yearFrom) : undefined,
      yearTo:   yearTo   ? Number(yearTo)   : undefined,
      fieldsOfStudy,
    });

    res.json(result);
  } catch (err) {
    console.error('[Search Error]', err.message);
    // Return a clean error instead of crashing
    res.status(502).json({
      error: err.message || 'Failed to fetch results from Semantic Scholar. Please try again.',
    });
  }
});

router.get('/:paperId', async (req, res, next) => {
  try {
    const { paperId } = req.params;
    if (!paperId || paperId.length < 3) {
      return res.status(400).json({ error: 'Invalid paper ID.' });
    }
    const paper = await getPaperById(paperId);
    if (!paper) {
      return res.status(404).json({ error: 'Paper not found.' });
    }
    res.json(paper);
  } catch (err) {
    console.error('[Paper Error]', err.message);
    if (err.response?.status === 404) {
      return res.status(404).json({ error: 'Paper not found.' });
    }
    res.status(502).json({
      error: err.message || 'Failed to fetch paper. Please try again.',
    });
  }
});

export default router;
