import express from 'express';
import { summarizePaper, extractKeywords } from '../services/openai.js';
import { getPaperById } from '../services/semanticScholar.js';

const router = express.Router();

/**
 * POST /api/summarize
 * Body: { paper: {...} } or { paperId: "..." }
 * Returns an AI-generated summary of the paper
 */
router.post('/', async (req, res, next) => {
  try {
    let { paper, paperId } = req.body;

    if (paperId && !paper) {
      paper = await getPaperById(paperId);
      if (!paper) {
        return res.status(404).json({ error: 'Paper not found.' });
      }
    }

    if (!paper || !paper.title) {
      return res.status(400).json({ error: 'A paper object with at least a title is required.' });
    }

    if (!paper.abstract) {
      return res.status(400).json({ error: 'Cannot summarize a paper without an abstract.' });
    }

    const [summary, keywords] = await Promise.all([
      summarizePaper(paper),
      extractKeywords(paper),
    ]);

    res.json({
      paperId: paper.id,
      title: paper.title,
      summary,
      keywords,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
