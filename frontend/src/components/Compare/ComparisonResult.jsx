import React, { useState } from 'react';
import { Copy, Check, Download, RefreshCw } from 'lucide-react';
import MarkdownRenderer from '../UI/MarkdownRenderer.jsx';
import Badge from '../UI/Badge.jsx';
import toast from 'react-hot-toast';

export default function ComparisonResult({ result, onRerun }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    await navigator.clipboard.writeText(result.comparison);
    setCopied(true);
    toast.success('Comparison copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  }

  function handleDownload() {
    const paperList = result.papers
      .map((p, i) => `[${i + 1}] ${p.title} (${p.year || 'n.d.'})`)
      .join('\n');

    const md = `# Methodology Comparison\n\nPapers compared:\n${paperList}\n\n---\n\n${result.comparison}`;
    const blob = new Blob([md], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'methodology-comparison.md';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Downloaded comparison.md');
  }

  return (
    <div className="bg-surface0 border border-surface1 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-surface1 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-text">Comparison Analysis</h2>
          <Badge variant="green">{result.paperCount} papers</Badge>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onRerun}
            className="flex items-center gap-1.5 text-xs text-subtext0 hover:text-mauve transition-colors"
          >
            <RefreshCw size={13} />
            Re-run
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs text-subtext0 hover:text-text transition-colors"
          >
            {copied ? <Check size={13} className="text-green" /> : <Copy size={13} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-1.5 text-xs text-subtext0 hover:text-text transition-colors"
          >
            <Download size={13} />
            Export .md
          </button>
        </div>
      </div>

      {/* Paper index */}
      <div className="px-5 py-3 bg-mantle border-b border-surface1 flex flex-wrap gap-2">
        {result.papers.map((p, i) => (
          <span
            key={p.id}
            className="inline-flex items-center gap-1.5 text-xs text-subtext1 bg-surface0 border border-surface1 rounded-full px-2.5 py-1"
          >
            <span className="w-4 h-4 rounded-full bg-mauve flex items-center justify-center text-base font-bold text-xs">
              {i + 1}
            </span>
            <span className="max-w-[200px] truncate">{p.title}</span>
            {p.year && <span className="text-subtext0">({p.year})</span>}
          </span>
        ))}
      </div>

      {/* Markdown content */}
      <div className="p-5">
        <MarkdownRenderer content={result.comparison} />
      </div>
    </div>
  );
}
