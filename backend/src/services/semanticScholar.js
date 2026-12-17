import axios from 'axios';

const BASE_URL = 'https://api.semanticscholar.org/graph/v1';

// Minimal fields — fewer fields = faster responses, less likely to hit limits
const PAPER_FIELDS = [
  'paperId',
  'title',
  'abstract',
  'year',
  'authors',
  'citationCount',
  'referenceCount',
  'fieldsOfStudy',
  'publicationDate',
  'journal',
  'externalIds',
  'url',
  'openAccessPdf',
  'tldr',
  'influentialCitationCount',
].join(',');

function buildHeaders() {
  const headers = { 'User-Agent': 'ResearchAssistant/1.0' };
  // Only add API key if it looks valid (not the placeholder)
  const key = process.env.SEMANTIC_SCHOLAR_API_KEY;
  if (key && key.length > 20 && !key.startsWith('your-')) {
    headers['x-api-key'] = key;
  }
  return headers;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function withRetry(fn, maxRetries = 4) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      const status = err.response?.status;

      if ((status === 429 || status === 500 || status === 503) && attempt < maxRetries) {
        const delay = (attempt + 1) * 3000; // 3s, 6s, 9s, 12s
        console.warn(`[SemanticScholar] ${status} — retrying in ${delay / 1000}s (attempt ${attempt + 1})`);
        await sleep(delay);
        continue;
      }

      if (status === 429) throw new Error('Rate limit reached. Please wait a few seconds and search again.');
      if (status === 404) throw new Error('Not found.');
      throw err;
    }
  }
}

export async function searchPapers({ query, limit = 10, offset = 0, yearFrom, yearTo, fieldsOfStudy }) {
  const params = { query, limit, offset, fields: PAPER_FIELDS };

  if (yearFrom || yearTo) {
    params.year = `${yearFrom || ''}-${yearTo || ''}`;
  }
  if (fieldsOfStudy && fieldsOfStudy.length > 0) {
    params.fieldsOfStudy = fieldsOfStudy.join(',');
  }

  const response = await withRetry(() =>
    axios.get(`${BASE_URL}/paper/search`, {
      params,
      headers: buildHeaders(),
      timeout: 30000,
    })
  );

  return {
    total: response.data.total || 0,
    papers: (response.data.data || []).map(normalizePaper),
  };
}

export async function getPaperById(paperId) {
  const response = await withRetry(() =>
    axios.get(`${BASE_URL}/paper/${paperId}`, {
      params: { fields: PAPER_FIELDS },
      headers: buildHeaders(),
      timeout: 30000,
    })
  );
  return normalizePaper(response.data);
}

export async function getPapersByIds(paperIds) {
  const response = await withRetry(() =>
    axios.post(
      `${BASE_URL}/paper/batch`,
      { ids: paperIds },
      {
        params: { fields: PAPER_FIELDS },
        headers: { 'Content-Type': 'application/json', ...buildHeaders() },
        timeout: 30000,
      }
    )
  );
  return (response.data || []).map(normalizePaper);
}

function normalizePaper(paper) {
  if (!paper) return null;
  return {
    id: paper.paperId,
    title: paper.title || 'Untitled',
    abstract: paper.abstract || '',
    year: paper.year || null,
    authors: (paper.authors || []).map((a) => ({ id: a.authorId, name: a.name })),
    citationCount: paper.citationCount || 0,
    referenceCount: paper.referenceCount || 0,
    influentialCitationCount: paper.influentialCitationCount || 0,
    fieldsOfStudy: paper.fieldsOfStudy || [],
    publicationDate: paper.publicationDate || null,
    journal: paper.journal
      ? { name: paper.journal.name, volume: paper.journal.volume, pages: paper.journal.pages }
      : null,
    doi: paper.externalIds?.DOI || null,
    arxivId: paper.externalIds?.ArXiv || null,
    url: paper.url || null,
    pdfUrl: paper.openAccessPdf?.url || null,
    tldr: paper.tldr?.text || null,
  };
}
