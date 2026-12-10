import axios from 'axios';

// In development, Vite proxies /api → http://localhost:5000 (see vite.config.js).
// In production, set VITE_API_URL to your deployed backend URL.
const BASE_URL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 60000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const message =
      err.response?.data?.error ||
      err.message ||
      'Something went wrong. Please try again.';
    return Promise.reject(new Error(message));
  }
);

export function searchPapers({ q, limit = 10, offset = 0, yearFrom, yearTo, fields }) {
  return api.get('/search', {
    params: {
      q,
      limit,
      offset,
      ...(yearFrom && { yearFrom }),
      ...(yearTo && { yearTo }),
      ...(fields && { fields }),
    },
  });
}

export function getPaper(paperId) {
  return api.get(`/search/${paperId}`);
}

export function summarizePaper(paper) {
  return api.post('/summarize', { paper });
}

export function comparePapers(papers) {
  return api.post('/compare', { papers });
}

export function generateReport({ papers, reportType, topic, audience }) {
  return api.post('/report', { papers, reportType, topic, audience });
}
