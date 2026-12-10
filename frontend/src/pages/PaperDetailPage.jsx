import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getPaper } from '../lib/api.js';
import { useAsync } from '../lib/hooks.js';
import Spinner from '../components/UI/Spinner.jsx';
import ErrorMessage from '../components/UI/ErrorMessage.jsx';
import PaperMeta from '../components/Paper/PaperMeta.jsx';
import AbstractPanel from '../components/Paper/AbstractPanel.jsx';
import SummaryPanel from '../components/Paper/SummaryPanel.jsx';
import SelectionActions from '../components/Paper/SelectionActions.jsx';

export default function PaperDetailPage() {
  const { paperId } = useParams();
  const navigate = useNavigate();
  const { run, loading, error, data: paper } = useAsync(getPaper);

  useEffect(() => {
    if (paperId) run(paperId);
  }, [paperId]);

  return (
    <div className="space-y-5">
      {/* Back button */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-1.5 text-sm text-subtext0 hover:text-text transition-colors"
      >
        <ArrowLeft size={15} />
        Back
      </button>

      {loading && <Spinner label="Loading paper…" />}
      {error && <ErrorMessage message={error} onRetry={() => run(paperId)} />}

      {paper && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Main content — 2 cols */}
          <div className="lg:col-span-2 space-y-5">
            {/* Title */}
            <div>
              <h1 className="text-xl font-bold text-text leading-snug">{paper.title}</h1>
              {paper.publicationDate && (
                <p className="text-xs text-subtext0 mt-1">Published {paper.publicationDate}</p>
              )}
            </div>

            <AbstractPanel abstract={paper.abstract} tldr={paper.tldr} />
            <SummaryPanel paper={paper} />
          </div>

          {/* Sidebar — 1 col */}
          <div className="space-y-5">
            <SelectionActions paper={paper} />
            <PaperMeta paper={paper} />
          </div>
        </div>
      )}
    </div>
  );
}
