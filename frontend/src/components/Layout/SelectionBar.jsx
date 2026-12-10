import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, GitCompare, FileText, Layers } from 'lucide-react';
import { usePaperSelection } from '../../context/PaperSelectionContext.jsx';

export default function SelectionBar() {
  const { selectedPapers, removePaper, clearSelection, selectionCount } = usePaperSelection();
  const navigate = useNavigate();

  if (selectionCount === 0) return null;

  return (
    <div className="bg-surface0 border-b border-surface1 px-4 py-2">
      <div className="container mx-auto max-w-7xl flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-1.5 text-subtext1 text-xs font-medium shrink-0">
          <Layers size={14} />
          <span>{selectionCount} paper{selectionCount !== 1 ? 's' : ''} selected</span>
        </div>

        {/* Paper chips */}
        <div className="flex items-center gap-1.5 flex-wrap flex-1 min-w-0">
          {selectedPapers.map((paper) => (
            <span
              key={paper.id}
              className="inline-flex items-center gap-1 bg-surface1 text-subtext1 text-xs px-2 py-0.5 rounded-full max-w-[180px]"
            >
              <span className="truncate">{paper.title}</span>
              <button
                onClick={() => removePaper(paper.id)}
                className="shrink-0 hover:text-red ml-0.5 transition-colors"
                aria-label={`Remove ${paper.title}`}
              >
                <X size={11} />
              </button>
            </span>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          {selectionCount >= 2 && (
            <button
              onClick={() => navigate('/compare')}
              className="btn-sm btn-primary flex items-center gap-1.5"
            >
              <GitCompare size={13} />
              Compare
            </button>
          )}
          <button
            onClick={() => navigate('/report')}
            className="btn-sm btn-secondary flex items-center gap-1.5"
          >
            <FileText size={13} />
            Report
          </button>
          <button
            onClick={clearSelection}
            className="text-subtext0 hover:text-red text-xs transition-colors"
            aria-label="Clear all selections"
          >
            Clear all
          </button>
        </div>
      </div>
    </div>
  );
}
