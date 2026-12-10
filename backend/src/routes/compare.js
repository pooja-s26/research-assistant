import express from 'express';
import { comparePapers } from '../services/openai.js';
import { getPapersByIds } from '../services/semanticScholar.js';

const router = express.Router();

/**
 * POST /api/compare
 * Body: { papers: [{...}, {...}] } or { paperIds: ["id1", "id2"] }
 * Returns an AI methodology comparison of the papers
 */
router.post('/', async (req, res, next) => {
  try {
    let { papers, paperIds } = req.body;

    if (paperIds && !papers) {
      if (!Array.isArray(paperIds) || paperIds.length < 2) {
        return res.status(400).json({ error: 'Provide at least 2 paper IDs to compare.' });
      }
      papers = await getPapersByIds(paperIds);
      papers = papers.filter(Boolean);
    }

    if (!Array.isArray(papers) || papers.length < 2) {
      return res.status(400).json({ error: 'Provide at least 2 papers to compare.' });
    }

    if (papers.length > 8) {
      return res.status(400).json({ error: 'Compare at most 8 papers at a time.' });
    }

    // Ensure each paper has an abstract
    const papersWithAbstracts = papers.filter((p) => p.abstract && p.abstract.length > 20);
    if (papersWithAbstracts.length < 2) {
      return res.status(400).json({
        error: 'At least 2 of the selected papers must have abstracts for comparison.',
      });
    }

    const comparison = await comparePapers(papersWithAbstracts);

    res.json({
      paperCount: papersWithAbstracts.length,
      papers: papersWithAbstracts.map((p) => ({ id: p.id, title: p.title, year: p.year })),
      comparison,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
