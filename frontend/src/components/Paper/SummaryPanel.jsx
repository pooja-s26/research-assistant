import React, { useState } from 'react';
import { Sparkles, Copy, Check, AlertCircle } from 'lucide-react';
import Spinner from '../UI/Spinner.jsx';
import ErrorMessage from '../UI/ErrorMessage.jsx';
import MarkdownRenderer from '../UI/MarkdownRenderer.jsx';
import Badge from '../UI/Badge.jsx';
import { summarizePaper } from '../../lib/api.js';
import { useAsync } from '../../lib/hooks.js';
import toast from 'react-hot-toast';

export default function SummaryPanel({ paper }) {
  const { run, loading, error, data } = useAsync(summarizePaper);
  const [copied, setCopied] = useState(false);

  async function handleSummarize() {
    if (!paper.abstract) {
      toast.error('This paper has no abstract — cannot generate a summary.');
      return;
    }
    try {
      await run(paper);
    } catch {
      // error shown inline
    }
  }

  async function handleCopy() {
    if (!data?.summary) return;
    await navigator.clipboard.writeText(data.summary);
    setCopied(true);
    toast.success('Summary copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="bg-surface0 border border-surface1 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-3 border-b border-surface1">
        <div className="flex items-center gap-2">
          <Sparkles size={15} className="text-mauve" />
          <h2 className="text-sm font-semibold text-text">AI Summary</h2>
          {data && (
            <Badge variant="green">Generated</Badge>
          )}
        </div>
        {data?.summary && (
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs text-subtext0 hover:text-text transition-colors"
          >
            {copied ? <Check size={13} className="text-green" /> : <Copy size={13} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        )}
      </div>

      <div className="p-5">
        {/* Not yet generated */}
        {!data && !loading && !error && (
          <div className="space-y-4">
            {!paper.abstract && (
              <div className="flex items-start gap-2 text-xs text-yellow bg-yellow/10 border border-yellow/20 rounded-lg p-3">
                <AlertCircle size={14} className="shrink-0 mt-0.5" />
                <span>This paper has no abstract. Summary generation requires an abstract.</span>
              </div>
            )}
            <div className="text-center space-y-3 py-4">
              <p className="text-sm text-subtext0">
                Get an AI-powered breakdown covering methodology, findings, limitations, and impact.
              </p>
              <button
                onClick={handleSummarize}
                disabled={!paper.abstract}
                className="btn-primary flex items-center gap-2 mx-auto disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Sparkles size={15} />
                Generate Summary
              </button>
            </div>
          </div>
        )}

        {loading && <Spinner label="Generating AI summary…" />}

        {error && <ErrorMessage message={error} onRetry={handleSummarize} />}

        {data && (
          <div className="space-y-4">
            {/* Keywords */}
            {data.keywords?.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {data.keywords.map((kw) => (
                  <Badge key={kw} variant="mauve">{kw}</Badge>
                ))}
              </div>
            )}

            {/* Summary markdown */}
            <MarkdownRenderer content={data.summary} />

            {/* Regenerate */}
            <div className="pt-3 border-t border-surface1 flex justify-end">
              <button
                onClick={handleSummarize}
                className="text-xs text-subtext0 hover:text-mauve transition-colors flex items-center gap-1"
              >
                <Sparkles size={12} />
                Regenerate
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
