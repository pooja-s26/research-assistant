import React from 'react';
import {
  Users, Calendar, BookOpen, Quote, Hash,
  ExternalLink, FileText, Tag, TrendingUp,
} from 'lucide-react';
import Badge from '../UI/Badge.jsx';

export default function PaperMeta({ paper }) {
  const authorList = paper.authors?.map((a) => a.name).join(', ') || 'Unknown authors';

  const citationColor =
    paper.citationCount > 500 ? 'green'
    : paper.citationCount > 100 ? 'blue'
    : paper.citationCount > 10 ? 'mauve'
    : 'default';

  return (
    <div className="bg-surface0 border border-surface1 rounded-xl p-5 space-y-4">
      {/* Authors */}
      <div className="flex items-start gap-2 text-sm">
        <Users size={15} className="text-subtext0 shrink-0 mt-0.5" />
        <span className="text-subtext1 leading-relaxed">{authorList}</span>
      </div>

      {/* Year + Journal */}
      <div className="flex flex-wrap gap-4 text-sm">
        {paper.year && (
          <span className="flex items-center gap-1.5 text-subtext1">
            <Calendar size={14} className="text-subtext0" />
            {paper.year}
          </span>
        )}
        {paper.journal?.name && (
          <span className="flex items-center gap-1.5 text-subtext1 max-w-xs truncate">
            <BookOpen size={14} className="text-subtext0 shrink-0" />
            {paper.journal.name}
            {paper.journal.volume && ` · Vol. ${paper.journal.volume}`}
            {paper.journal.pages && ` · pp. ${paper.journal.pages}`}
          </span>
        )}
      </div>

      {/* Citation stats */}
      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-1.5">
          <Badge variant={citationColor}>
            <Quote size={10} className="mr-1" />
            {paper.citationCount?.toLocaleString() || 0} citations
          </Badge>
        </div>
        {paper.influentialCitationCount > 0 && (
          <Badge variant="peach">
            <TrendingUp size={10} className="mr-1" />
            {paper.influentialCitationCount} influential
          </Badge>
        )}
        {paper.referenceCount > 0 && (
          <Badge variant="default">
            <Hash size={10} className="mr-1" />
            {paper.referenceCount} references
          </Badge>
        )}
      </div>

      {/* Fields of study */}
      {paper.fieldsOfStudy?.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          <Tag size={13} className="text-subtext0 shrink-0 mt-0.5" />
          {paper.fieldsOfStudy.map((f) => (
            <Badge key={f} variant="mauve">{f}</Badge>
          ))}
        </div>
      )}

      {/* Publication type */}
      {paper.publicationTypes?.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {paper.publicationTypes.map((t) => (
            <Badge key={t} variant="blue">{t}</Badge>
          ))}
        </div>
      )}

      {/* External links */}
      <div className="flex flex-wrap gap-3 pt-1 border-t border-surface1">
        {paper.doi && (
          <a
            href={`https://doi.org/${paper.doi}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-xs text-subtext0 hover:text-mauve transition-colors"
          >
            <ExternalLink size={12} />
            DOI: {paper.doi}
          </a>
        )}
        {paper.pdfUrl && (
          <a
            href={paper.pdfUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-xs text-subtext0 hover:text-green transition-colors"
          >
            <FileText size={12} />
            Open PDF
          </a>
        )}
        {paper.url && (
          <a
            href={paper.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-xs text-subtext0 hover:text-blue transition-colors"
          >
            <ExternalLink size={12} />
            Semantic Scholar
          </a>
        )}
        {paper.arxivId && (
          <a
            href={`https://arxiv.org/abs/${paper.arxivId}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-xs text-subtext0 hover:text-peach transition-colors"
          >
            <ExternalLink size={12} />
            arXiv:{paper.arxivId}
          </a>
        )}
      </div>
    </div>
  );
}
