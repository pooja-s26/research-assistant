import React, { useState, useCallback } from 'react';
import { Sparkles } from 'lucide-react';
import SearchBar from '../components/Search/SearchBar.jsx';
import SearchFilters from '../components/Search/SearchFilters.jsx';
import SearchResults from '../components/Search/SearchResults.jsx';
import Pagination from '../components/Search/Pagination.jsx';
import { searchPapers } from '../lib/api.js';
import { useAsync } from '../lib/hooks.js';
import toast from 'react-hot-toast';

const SUGGESTED_QUERIES = [
  'transformer attention mechanism',
  'large language models',
  'diffusion models image generation',
  'reinforcement learning robotics',
  'graph neural networks',
  'federated learning privacy',
  'CRISPR gene editing',
  'climate change machine learning',
];

const DEFAULT_FILTERS = { limit: 10, fields: [] };

export default function SearchPage() {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [offset, setOffset] = useState(0);
  const [lastQuery, setLastQuery] = useState('');

  const { run, loading, error, data, reset } = useAsync(searchPapers);

  const doSearch = useCallback(
    async (q = query, off = 0) => {
      const trimmed = q.trim();
      if (!trimmed) return;
      setLastQuery(trimmed);
      setOffset(off);
      try {
        await run({
          q: trimmed,
          limit: filters.limit || 10,
          offset: off,
          yearFrom: filters.yearFrom,
          yearTo: filters.yearTo,
          fields: filters.fields?.length ? filters.fields.join(',') : undefined,
        });
      } catch {
        toast.error('Search failed. Check the backend is running.');
      }
    },
    [query, filters, run]
  );

  function handleSuggestion(q) {
    setQuery(q);
    doSearch(q, 0);
  }

  function handlePageChange(newOffset) {
    doSearch(lastQuery, newOffset);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <div className="space-y-5">
      {/* Hero */}
      <div className="text-center space-y-2 py-6">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="bg-mauve/20 rounded-full p-2">
            <Sparkles size={22} className="text-mauve" />
          </div>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-text">
          AI Research Paper Assistant
        </h1>
        <p className="text-subtext0 text-sm max-w-xl mx-auto">
          Search millions of academic papers, get AI-powered summaries, compare
          methodologies, and generate research reports instantly.
        </p>
      </div>

      {/* Search bar */}
      <SearchBar
        value={query}
        onChange={setQuery}
        onSubmit={() => doSearch(query, 0)}
        loading={loading}
      />

      {/* Filters */}
      <SearchFilters filters={filters} onChange={(f) => { setFilters(f); }} />

      {/* Search button */}
      <button
        onClick={() => doSearch(query, 0)}
        disabled={loading || !query.trim()}
        className="w-full btn-primary py-3 text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Searching…' : 'Search Papers'}
      </button>

      {/* Suggestions — only shown when no results yet */}
      {!data && !loading && (
        <div className="space-y-3">
          <p className="text-xs text-subtext0 font-medium uppercase tracking-wide text-center">
            Suggested topics
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            {SUGGESTED_QUERIES.map((q) => (
              <button
                key={q}
                onClick={() => handleSuggestion(q)}
                className="px-3 py-1.5 bg-surface0 border border-surface1 rounded-full text-xs text-subtext1 hover:border-mauve hover:text-mauve transition-colors"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      <SearchResults
        loading={loading}
        error={error}
        papers={data?.papers}
        total={data?.total}
        offset={offset}
        onRetry={() => doSearch(lastQuery, offset)}
      />

      {/* Pagination */}
      {data?.total > 0 && (
        <Pagination
          offset={offset}
          limit={filters.limit || 10}
          total={data.total}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
