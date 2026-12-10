import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Users,
  Calendar,
  Quote,
  ExternalLink,
  CheckSquare,
  Square,
  FileText,
  Plus,
} from 'lucide-react';
import Badge from '../UI/Badge.jsx';
import { usePaperSelection } from '../../context/PaperSelectionContext.jsx';

export default function PaperCard({ paper, rank }) {
  const navigate = useNavigate();
  const { togglePaper, isSelected, canAddMore } = usePaperSelection();
  const selected = isSelected(paper.id);

  const authorList =
    paper.authors?.length > 0
      ? paper.authors
          .slice(0, 3)
          .map((a) => a.name)
          .join(', ') + (paper.authors.length > 3 ? ` +${paper.authors.length - 3}` : '')
      : 'Unknown authors';

  const citationColor =
    paper.citationCount > 500
      ? 'green'
      : paper.citationCount > 100
      ? 'blue'
      : paper.citationCount > 10
      ? 'mauve'
      : 'default';

  return (
    <article
      className={`group bg-surface0 border rounded-xl p-4 transition-all duration-200 hover:border-mauve/50 hover:shadow-lg hover:shadow-mauve/5 ${
        selected ? 'border-mauve bg-mauve/5' : 'border-surface1'
      }`}
    >
      <div className="flex gap-3">
        {/* Rank number */}
        {rank !== undefined && (
          <div className="shrink-0 w-6 h-6 rounded-full bg-surface1 flex items-center justify-center text-xs text-subtext0 font-mono mt-0.5">
            {rank}
          </div>
        )}

        <div className="flex-1 min-w-0">
          {/* Title row */}
          <div className="flex items-start gap-2">
            <button
              onClick={() => navigate(`/paper/${paper.id}`)}
              className="flex-1 text-left text-text font-semibold text-sm leading-snug hover:text-mauve transition-colors line-clamp-2"
            >
              {paper.title}
            </button>

            {/* Select toggle */}
            <button
              onClick={() => togglePaper(paper)}
              disabled={!selected && !canAddMore}
              title={
                selected
                  ? 'Remove from selection'
                  : canAddMore
                  ? 'Add to selection'
                  : 'Selection full (max 8)'
              }
              className={`shrink-0 mt-0.5 transition-colors ${
                selected
                  ? 'text-mauve'
                  : canAddMore
                  ? 'text-subtext0 hover:text-mauve'
                  : 'text-surface2 cursor-not-allowed'
              }`}
            >
              {selected ? <CheckSquare size={16} /> : <Square size={16} />}
            </button>
          </div>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1.5 text-xs text-subtext0">
            {paper.authors?.length > 0 && (
              <span className="flex items-center gap-1">
                <Users size={11} />
                {authorList}
              </span>
            )}
            {paper.year && (
              <span className="flex items-center gap-1">
                <Calendar size={11} />
                {paper.year}
              </span>
            )}
            {paper.journal?.name && (
              <span className="flex items-center gap-1 max-w-[200px] truncate">
                <BookOpen size={11} />
                {paper.journal.name}
              </span>
            )}
          </div>

          {/* TL;DR or abstract snippet */}
          {(paper.tldr || paper.abstract) && (
            <p className="mt-2 text-xs text-subtext1 leading-relaxed line-clamp-3">
              {paper.tldr ? (
                <>
                  <span className="text-peach font-medium">TL;DR: </span>
                  {paper.tldr}
                </>
              ) : (
                paper.abstract
              )}
            </p>
          )}

          {/* Footer row */}
          <div className="flex flex-wrap items-center gap-2 mt-3">
            {/* Citation badge */}
            <Badge variant={citationColor}>
              <Quote size={10} className="mr-1" />
              {paper.citationCount?.toLocaleString() || 0} citations
            </Badge>

            {/* Fields */}
            {paper.fieldsOfStudy?.slice(0, 2).map((f) => (
              <Badge key={f} variant="default">
                {f}
              </Badge>
            ))}

            {/* Spacer */}
            <div className="flex-1" />

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              {paper.pdfUrl && (
                <a
                  href={paper.pdfUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1 text-xs text-subtext0 hover:text-green transition-colors"
                  title="Open PDF"
                >
                  <FileText size={13} />
                  PDF
                </a>
              )}
              {paper.url && (
                <a
                  href={paper.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1 text-xs text-subtext0 hover:text-blue transition-colors"
                  title="View on Semantic Scholar"
                >
                  <ExternalLink size={13} />
                  Source
                </a>
              )}
              <button
                onClick={() => navigate(`/paper/${paper.id}`)}
                className="flex items-center gap-1 text-xs text-subtext0 hover:text-mauve transition-colors"
              >
                <Plus size={13} />
                Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
