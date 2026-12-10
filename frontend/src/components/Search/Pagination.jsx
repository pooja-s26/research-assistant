import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function Pagination({ offset, limit, total, onPageChange }) {
  const page = Math.floor(offset / limit);
  const totalPages = Math.ceil(total / limit);

  if (totalPages <= 1) return null;

  const canPrev = page > 0;
  const canNext = page < totalPages - 1;

  // Build page numbers window: show 5 pages around current
  const window = 2;
  const pages = [];
  for (let p = Math.max(0, page - window); p <= Math.min(totalPages - 1, page + window); p++) {
    pages.push(p);
  }

  return (
    <nav className="flex items-center justify-center gap-1.5 mt-6" aria-label="Pagination">
      <button
        onClick={() => onPageChange((page - 1) * limit)}
        disabled={!canPrev}
        className="p-2 rounded-lg text-subtext1 hover:text-text hover:bg-surface1 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        aria-label="Previous page"
      >
        <ChevronLeft size={16} />
      </button>

      {pages[0] > 0 && (
        <>
          <PageBtn p={0} current={page} onClick={onPageChange} limit={limit} />
          {pages[0] > 1 && <span className="text-subtext0 text-xs px-1">…</span>}
        </>
      )}

      {pages.map((p) => (
        <PageBtn key={p} p={p} current={page} onClick={onPageChange} limit={limit} />
      ))}

      {pages[pages.length - 1] < totalPages - 1 && (
        <>
          {pages[pages.length - 1] < totalPages - 2 && (
            <span className="text-subtext0 text-xs px-1">…</span>
          )}
          <PageBtn p={totalPages - 1} current={page} onClick={onPageChange} limit={limit} />
        </>
      )}

      <button
        onClick={() => onPageChange((page + 1) * limit)}
        disabled={!canNext}
        className="p-2 rounded-lg text-subtext1 hover:text-text hover:bg-surface1 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        aria-label="Next page"
      >
        <ChevronRight size={16} />
      </button>
    </nav>
  );
}

function PageBtn({ p, current, onClick, limit }) {
  return (
    <button
      onClick={() => onClick(p * limit)}
      className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${
        p === current
          ? 'bg-mauve text-base'
          : 'text-subtext1 hover:text-text hover:bg-surface1'
      }`}
    >
      {p + 1}
    </button>
  );
}
