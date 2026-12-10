import React from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Calendar, Quote, ArrowRight } from 'lucide-react';
import { usePaperSelection } from '../../context/PaperSelectionContext.jsx';
import Badge from '../UI/Badge.jsx';

export default function PaperSelectionGrid({ onCompare, loading }) {
  const { selectedPapers, removePaper, clearSelection } = usePaperSelection();
  const navigate = useNavigate();

  if (selectedPapers.length === 0) {
    return (
      <div className="bg-surface0 border border-surface1 rounded-xl p-10 text-center space-y-4">
        <p className="text-subtext0 text-sm">No papers selected yet.</p>
        <p className="text-subtext0 text-xs max-w-sm mx-auto">
          Search for papers and use the checkbox on each card to select 2–8 papers for comparison.
        </p>
        <button
          onClick={() => navigate('/search')}
          className="btn-primary flex items-center gap-2 mx-auto"
        >
          Go to Search
          <ArrowRight size={15} />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-subtext1">
          {selectedPapers.length} paper{selectedPapers.length !== 1 ? 's' : ''} selected
          <span className="text-subtext0 font-normal ml-1">(min 2, max 8)</span>
        </h2>
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/search')}
            className="text-xs text-subtext0 hover:text-mauve transition-colors"
          >
            + Add more
          </button>
          <button
            onClick={clearSelection}
            className="text-xs text-subtext0 hover:text-red transition-colors"
          >
            Clear all
          </button>
        </div>
      </div>

      {/* Paper chips grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {selectedPapers.map((paper, i) => (
          <div
            key={paper.id}
            className="flex items-start gap-2 bg-surface0 border border-surface1 rounded-lg px-3 py-2.5 group"
          >
            <div className="shrink-0 w-5 h-5 rounded-full bg-mauve/20 flex items-center justify-center text-xs text-mauve font-bold mt-0.5">
              {i + 1}
            </div>
            <div className="flex-1 min-w-0 space-y-1">
              <p className="text-xs font-medium text-text leading-snug line-clamp-2">{paper.title}</p>
              <div className="flex items-center gap-2 flex-wrap">
                {paper.year && (
                  <span className="flex items-center gap-0.5 text-xs text-subtext0">
                    <Calendar size={10} />
                    {paper.year}
                  </span>
                )}
                <Badge variant="default">
                  <Quote size={9} className="mr-0.5" />
                  {paper.citationCount?.toLocaleString() || 0}
                </Badge>
                {paper.fieldsOfStudy?.[0] && (
                  <Badge variant="mauve">{paper.fieldsOfStudy[0]}</Badge>
                )}
              </div>
            </div>
            <button
              onClick={() => removePaper(paper.id)}
              className="shrink-0 text-subtext0 hover:text-red opacity-0 group-hover:opacity-100 transition-all mt-0.5"
              aria-label={`Remove ${paper.title}`}
            >
              <X size={14} />
            </button>
          </div>
        ))}
      </div>

      {/* Compare button */}
      <button
        onClick={onCompare}
        disabled={selectedPapers.length < 2 || loading}
        className="w-full btn-primary py-3 font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? (
          'Analyzing papers…'
        ) : (
          <>Compare Methodologies<ArrowRight size={16} /></>
        )}
      </button>

      {selectedPapers.length < 2 && (
        <p className="text-xs text-subtext0 text-center">
          Select at least 2 papers to compare.
        </p>
      )}
    </div>
  );
}
