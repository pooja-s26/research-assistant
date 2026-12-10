import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ArrowRight, Calendar, Quote } from 'lucide-react';
import { usePaperSelection } from '../../context/PaperSelectionContext.jsx';

export default function ReportPaperList() {
  const { selectedPapers, removePaper } = usePaperSelection();
  const navigate = useNavigate();

  if (selectedPapers.length === 0) {
    return (
      <div className="bg-surface0 border border-surface1 rounded-xl p-8 text-center space-y-3">
        <p className="text-sm text-subtext0">No papers selected.</p>
        <p className="text-xs text-subtext0 max-w-sm mx-auto">
          Search for papers and select them to include in your report.
        </p>
        <button
          onClick={() => navigate('/search')}
          className="btn-primary flex items-center gap-2 mx-auto"
        >
          Go to Search <ArrowRight size={15} />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between mb-1">
        <p className="text-xs text-subtext0 font-medium uppercase tracking-wide">
          Papers to include ({selectedPapers.length})
        </p>
        <button
          onClick={() => navigate('/search')}
          className="text-xs text-subtext0 hover:text-mauve transition-colors"
        >
          + Add more
        </button>
      </div>

      {selectedPapers.map((paper, i) => (
        <div
          key={paper.id}
          className="flex items-start gap-2 bg-surface0 border border-surface1 rounded-lg px-3 py-2.5 group"
        >
          <div className="shrink-0 w-5 h-5 rounded-full bg-mauve/20 flex items-center justify-center text-xs text-mauve font-bold mt-0.5">
            {i + 1}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-medium text-text leading-snug line-clamp-2">{paper.title}</p>
            <div className="flex items-center gap-2 mt-1 flex-wrap">
              {paper.year && (
                <span className="flex items-center gap-0.5 text-xs text-subtext0">
                  <Calendar size={10} /> {paper.year}
                </span>
              )}
              {paper.authors?.[0] && (
                <span className="text-xs text-subtext0 truncate max-w-[160px]">
                  {paper.authors[0].name}{paper.authors.length > 1 ? ` et al.` : ''}
                </span>
              )}
              <span className="flex items-center gap-0.5 text-xs text-subtext0">
                <Quote size={10} /> {paper.citationCount?.toLocaleString() || 0}
              </span>
            </div>
          </div>
          <button
            onClick={() => removePaper(paper.id)}
            className="shrink-0 text-subtext0 hover:text-red opacity-0 group-hover:opacity-100 transition-all mt-0.5"
            aria-label="Remove"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
