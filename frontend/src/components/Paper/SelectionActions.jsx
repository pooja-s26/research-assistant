import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckSquare, Square, GitCompare, FileText } from 'lucide-react';
import { usePaperSelection } from '../../context/PaperSelectionContext.jsx';

export default function SelectionActions({ paper }) {
  const navigate = useNavigate();
  const { togglePaper, isSelected, canAddMore, selectionCount } = usePaperSelection();
  const selected = isSelected(paper.id);

  return (
    <div className="bg-surface0 border border-surface1 rounded-xl p-4 space-y-3">
      <h3 className="text-xs font-semibold text-subtext0 uppercase tracking-wide">Actions</h3>

      {/* Select toggle */}
      <button
        onClick={() => togglePaper(paper)}
        disabled={!selected && !canAddMore}
        className={`w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors border ${
          selected
            ? 'bg-mauve/10 border-mauve text-mauve'
            : canAddMore
            ? 'bg-surface1 border-surface2 text-subtext1 hover:border-mauve hover:text-mauve'
            : 'bg-surface1 border-surface2 text-surface2 cursor-not-allowed'
        }`}
      >
        {selected ? <CheckSquare size={15} /> : <Square size={15} />}
        {selected ? 'Remove from selection' : canAddMore ? 'Add to selection' : 'Selection full (max 8)'}
      </button>

      {/* Go to compare */}
      {selectionCount >= 2 && (
        <button
          onClick={() => navigate('/compare')}
          className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium bg-surface1 border border-surface2 text-subtext1 hover:border-blue hover:text-blue transition-colors"
        >
          <GitCompare size={15} />
          Compare {selectionCount} papers
        </button>
      )}

      {/* Go to report */}
      {selectionCount >= 1 && (
        <button
          onClick={() => navigate('/report')}
          className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium bg-surface1 border border-surface2 text-subtext1 hover:border-green hover:text-green transition-colors"
        >
          <FileText size={15} />
          Generate report
        </button>
      )}
    </div>
  );
}
