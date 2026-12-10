import React from 'react';
import { TrendingUp, Calendar, Quote } from 'lucide-react';

export default function CompareStats({ papers }) {
  if (!papers || papers.length === 0) return null;

  const years = papers.map((p) => p.year).filter(Boolean);
  const citations = papers.map((p) => p.citationCount || 0);
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);
  const totalCitations = citations.reduce((a, b) => a + b, 0);
  const mostCited = papers.reduce((best, p) =>
    (p.citationCount || 0) > (best.citationCount || 0) ? p : best
  );

  const statCard = (icon, label, value, sub) => (
    <div className="bg-surface0 border border-surface1 rounded-xl px-4 py-3 space-y-1">
      <div className="flex items-center gap-1.5 text-xs text-subtext0">
        {icon}
        {label}
      </div>
      <p className="text-lg font-bold text-text">{value}</p>
      {sub && <p className="text-xs text-subtext0 truncate">{sub}</p>}
    </div>
  );

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {statCard(
        <Calendar size={12} />,
        'Year span',
        years.length > 0 ? (minYear === maxYear ? String(minYear) : `${minYear}–${maxYear}`) : 'N/A',
        `${papers.length} papers`
      )}
      {statCard(
        <Quote size={12} />,
        'Total citations',
        totalCitations.toLocaleString(),
        `avg ${Math.round(totalCitations / papers.length).toLocaleString()}`
      )}
      {statCard(
        <TrendingUp size={12} />,
        'Most cited',
        mostCited.citationCount?.toLocaleString() || '0',
        mostCited.title?.slice(0, 40) + (mostCited.title?.length > 40 ? '…' : '')
      )}
    </div>
  );
}
