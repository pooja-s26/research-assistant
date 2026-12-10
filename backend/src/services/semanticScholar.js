import axios from 'axios';

const BASE_URL = 'https://api.semanticscholar.org/graph/v1';

const PAPER_FIELDS = [
  'paperId',
  'title',
  'abstract',
  'year',
  'authors',
  'citationCount',
  'referenceCount',
  'fieldsOfStudy',
  'publicationTypes',
  'publicationDate',
  'journal',
  'externalIds',
  'url',
  'openAccessPdf',
  'tldr',
  'influentialCitationCount',
].join(',');

function buildHeaders() {
  return {
    'User-Agent': 'ResearchAssistant/1.0',
    ...(process.env.SEMANTIC_SCHOLAR_API_KEY
      ? { 'x-api-key': process.env.SEMANTIC_SCHOLAR_API_KEY }
      : {}),
  };
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function withRetry(fn, maxRetries = 3) {
  let lastErr;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      const status = err.response?.status;
      if (status === 429 && attempt < maxRetries) {
        const delay = Math.pow(2, attempt + 1) * 1000;
        console.warn(`[SemanticScholar] 429 rate limited — retrying in ${delay / 1000}s (attempt ${attempt + 1}/${maxRetries})`);
        await sleep(delay);
        lastErr = err;
        continue;
      }
      if (status === 429) {
        throw new Error('Semantic Scholar rate limit reached. Please wait a few seconds and try again.');
      }
      throw err;
    }
  }
  throw lastErr;
}

export async function searchPapers({ query, limit = 10, offset = 0, yearFrom, yearTo, fieldsOfStudy }) {
  const params = {
    query,
    limit,
    offset,
    fields: PAPER_FIELDS,
  };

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
      timeout: 20000,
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
      timeout: 20000,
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
        timeout: 20000,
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
    authors: (paper.authors || []).map((a) => ({
      id: a.authorId,
      name: a.name,
    })),
    citationCount: paper.citationCount || 0,
    referenceCount: paper.referenceCount || 0,
    influentialCitationCount: paper.influentialCitationCount || 0,
    fieldsOfStudy: paper.fieldsOfStudy || [],
    publicationTypes: paper.publicationTypes || [],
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
