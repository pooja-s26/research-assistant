import React, { useState } from 'react';
import { Copy, Check, Download, RefreshCw, ExternalLink } from 'lucide-react';
import MarkdownRenderer from '../UI/MarkdownRenderer.jsx';
import Badge from '../UI/Badge.jsx';
import toast from 'react-hot-toast';

const REPORT_TYPE_LABELS = {
  'literature-review': 'Literature Review',
  'state-of-the-art': 'State of the Art',
  'research-gap': 'Research Gap Analysis',
  executive: 'Executive Summary',
};

export default function ReportViewer({ result, onRegenerate }) {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('report');

  async function handleCopy() {
    await navigator.clipboard.writeText(result.report);
    setCopied(true);
    toast.success('Report copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  }

  function handleDownload() {
    const filename = (result.topic || 'research-report')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 50);

    const blob = new Blob([result.report], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.md`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Downloaded ${filename}.md`);
  }

  function handleDownloadJson() {
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'report-data.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  const generatedDate = result.generatedAt
    ? new Date(result.generatedAt).toLocaleString()
    : null;

  return (
    <div className="bg-surface0 border border-surface1 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-surface1 flex-wrap gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <h2 className="text-sm font-semibold text-text">Generated Report</h2>
          <Badge variant="green">{REPORT_TYPE_LABELS[result.reportType] || result.reportType}</Badge>
          <Badge variant="blue">{result.paperCount} papers</Badge>
          <Badge variant="default">{result.audience}</Badge>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={onRegenerate}
            className="flex items-center gap-1.5 text-xs text-subtext0 hover:text-mauve transition-colors"
          >
            <RefreshCw size={13} />
            Regenerate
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
            .md
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-surface1 px-5">
        {['report', 'references'].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-2 text-xs font-medium border-b-2 transition-colors -mb-px capitalize ${
              activeTab === tab
                ? 'border-mauve text-mauve'
                : 'border-transparent text-subtext0 hover:text-text'
            }`}
          >
            {tab === 'references' ? `References (${result.references?.length || 0})` : tab}
          </button>
        ))}
      </div>

      {/* Report tab */}
      {activeTab === 'report' && (
        <div className="p-5">
          {generatedDate && (
            <p className="text-xs text-subtext0 mb-4">Generated on {generatedDate}</p>
          )}
          <MarkdownRenderer content={result.report} />
        </div>
      )}

      {/* References tab */}
      {activeTab === 'references' && (
        <div className="p-5 space-y-3">
          {result.references?.length > 0 ? (
            result.references.map((ref) => (
              <div
                key={ref.index}
                className="flex items-start gap-3 p-3 bg-mantle rounded-lg border border-surface1"
              >
                <span className="shrink-0 w-6 h-6 rounded-full bg-surface1 flex items-center justify-center text-xs text-subtext0 font-mono">
                  {ref.index}
                </span>
                <div className="flex-1 min-w-0 space-y-0.5">
                  <p className="text-sm font-medium text-text leading-snug">{ref.title}</p>
                  <p className="text-xs text-subtext1">{ref.authors}</p>
                  <p className="text-xs text-subtext0">
                    {ref.year} · {ref.journal}
                    {ref.doi && ` · DOI: ${ref.doi}`}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {ref.doi && (
                    <a
                      href={`https://doi.org/${ref.doi}`}
                      target="_blank"
                      rel="noreferrer"
                      className="text-subtext0 hover:text-mauve transition-colors"
                      title="Open DOI"
                    >
                      <ExternalLink size={13} />
                    </a>
                  )}
                  {ref.url && !ref.doi && (
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noreferrer"
                      className="text-subtext0 hover:text-mauve transition-colors"
                      title="View source"
                    >
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-subtext0 text-center py-6">No references available.</p>
          )}

          <div className="pt-2 border-t border-surface1 flex justify-end">
            <button
              onClick={handleDownloadJson}
              className="text-xs text-subtext0 hover:text-text flex items-center gap-1 transition-colors"
            >
              <Download size={12} />
              Export full data as JSON
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
