import React from 'react';
import { FileSearch } from 'lucide-react';
import PaperCard from './PaperCard.jsx';
import Spinner from '../UI/Spinner.jsx';
import ErrorMessage from '../UI/ErrorMessage.jsx';

export default function SearchResults({ loading, error, papers, total, offset, onRetry }) {
  if (loading) {
    return <Spinner label="Searching papers…" />;
  }

  if (error) {
    return <ErrorMessage message={error} onRetry={onRetry} />;
  }

  if (!papers) return null;

  if (papers.length === 0) {
    return (
      <div className="flex flex-col items-center gap-3 py-16 text-subtext0">
        <FileSearch size={40} className="opacity-40" />
        <p className="text-sm">No papers found. Try different keywords or adjust your filters.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-xs text-subtext0">
        Showing {offset + 1}–{offset + papers.length}
        {total > 0 && <> of <span className="text-subtext1 font-medium">{total.toLocaleString()}</span> results</>}
      </p>

      <div className="space-y-3">
        {papers.map((paper, i) => (
          <PaperCard key={paper.id} paper={paper} rank={offset + i + 1} />
        ))}
      </div>
    </div>
  );
}
