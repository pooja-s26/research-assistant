import express from 'express';
import { summarizePaper } from '../services/gemini.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { paper } = req.body;

    if (!paper || !paper.title) {
      return res.status(400).json({ error: 'A paper object with a title is required.' });
    }
    if (!paper.abstract) {
      return res.status(400).json({ error: 'This paper has no abstract — cannot generate a summary.' });
    }

    const summary = await summarizePaper(paper);
    res.json({ summary, title: paper.title });
  } catch (err) {
    console.error('[Summarize Error]', err.message);
    res.status(500).json({ error: err.message || 'Failed to generate summary.' });
  }
});

export default router;
