import express from 'express';
import { generateReport } from '../services/openai.js';
import { getPapersByIds } from '../services/semanticScholar.js';

const router = express.Router();

const VALID_REPORT_TYPES = ['literature-review', 'state-of-the-art', 'research-gap', 'executive'];
const VALID_AUDIENCES = ['researchers', 'students', 'industry', 'general'];

/**
 * POST /api/report
 * Body: { 
 *   papers: [{...}] or paperIds: ["id1", ...],
 *   reportType: "literature-review" | "state-of-the-art" | "research-gap" | "executive",
 *   topic: "optional topic/title for the report",
 *   audience: "researchers" | "students" | "industry" | "general"
 * }
 * Returns a fully generated Markdown research report
 */
router.post('/', async (req, res, next) => {
  try {
    let { papers, paperIds, reportType = 'literature-review', topic = '', audience = 'researchers' } = req.body;

    if (!VALID_REPORT_TYPES.includes(reportType)) {
      return res.status(400).json({
        error: `Invalid reportType. Must be one of: ${VALID_REPORT_TYPES.join(', ')}`,
      });
    }

    if (!VALID_AUDIENCES.includes(audience)) {
      return res.status(400).json({
        error: `Invalid audience. Must be one of: ${VALID_AUDIENCES.join(', ')}`,
      });
    }

    if (paperIds && !papers) {
      if (!Array.isArray(paperIds) || paperIds.length === 0) {
        return res.status(400).json({ error: 'Provide at least 1 paper ID.' });
      }
      papers = await getPapersByIds(paperIds);
      papers = papers.filter(Boolean);
    }

    if (!Array.isArray(papers) || papers.length === 0) {
      return res.status(400).json({ error: 'Provide at least 1 paper.' });
    }

    if (papers.length > 15) {
      return res.status(400).json({ error: 'Generate reports for at most 15 papers at a time.' });
    }

    const report = await generateReport(papers, { reportType, topic, audience });

    // Build bibliography
    const references = papers.map((p, i) => ({
      index: i + 1,
      authors: p.authors?.map((a) => a.name).join(', ') || 'Unknown',
      year: p.year || 'n.d.',
      title: p.title,
      journal: p.journal?.name || 'Preprint',
      doi: p.doi || null,
      url: p.url || null,
    }));

    res.json({
      reportType,
      topic: topic || 'AI Research Report',
      audience,
      paperCount: papers.length,
      report,
      references,
      generatedAt: new Date().toISOString(),
    });
  } catch (err) {
    next(err);
  }
});

export default router;
