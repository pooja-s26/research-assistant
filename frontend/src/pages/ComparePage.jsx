import React, { useState } from 'react';
import { GitCompare } from 'lucide-react';
import PaperSelectionGrid from '../components/Compare/PaperSelectionGrid.jsx';
import ComparisonResult from '../components/Compare/ComparisonResult.jsx';
import CompareStats from '../components/Compare/CompareStats.jsx';
import Spinner from '../components/UI/Spinner.jsx';
import ErrorMessage from '../components/UI/ErrorMessage.jsx';
import { comparePapers } from '../lib/api.js';
import { useAsync } from '../lib/hooks.js';
import { usePaperSelection } from '../context/PaperSelectionContext.jsx';
import toast from 'react-hot-toast';

export default function ComparePage() {
  const { selectedPapers } = usePaperSelection();
  const { run, loading, error, data, reset } = useAsync(comparePapers);
  const [hasRun, setHasRun] = useState(false);

  async function handleCompare() {
    if (selectedPapers.length < 2) {
      toast.error('Select at least 2 papers to compare.');
      return;
    }
    const papersWithAbstracts = selectedPapers.filter(
      (p) => p.abstract && p.abstract.length > 20
    );
    if (papersWithAbstracts.length < 2) {
      toast.error('At least 2 selected papers must have abstracts.');
      return;
    }
    reset();
    setHasRun(true);
    try {
      await run(papersWithAbstracts);
    } catch {
      toast.error('Comparison failed. Check the backend is running.');
    }
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <div className="bg-blue/20 rounded-lg p-2">
          <GitCompare size={20} className="text-blue" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-text">Methodology Comparison</h1>
          <p className="text-sm text-subtext0">
            Select 2–8 papers and get a detailed AI analysis comparing their approaches,
            findings, and research gaps.
          </p>
        </div>
      </div>

      {/* Stats strip (only when papers are selected) */}
      {selectedPapers.length > 0 && <CompareStats papers={selectedPapers} />}

      {/* Selection grid + compare button */}
      <PaperSelectionGrid onCompare={handleCompare} loading={loading} />

      {/* Loading state */}
      {loading && (
        <div className="bg-surface0 border border-surface1 rounded-xl p-8">
          <Spinner label="Comparing methodologies with AI… this may take 20–40 seconds." />
        </div>
      )}

      {/* Error state */}
      {!loading && error && (
        <ErrorMessage message={error} onRetry={handleCompare} />
      )}

      {/* Results */}
      {!loading && data && (
        <ComparisonResult result={data} onRerun={handleCompare} />
      )}

      {/* Guidance when nothing has run yet */}
      {!hasRun && selectedPapers.length < 2 && (
        <div className="bg-surface0 border border-surface1 rounded-xl p-6 space-y-3">
          <h3 className="text-sm font-semibold text-subtext1">What you'll get</h3>
          <ul className="space-y-2 text-sm text-subtext0">
            {[
              'Overview table comparing approach, dataset, key metric, and result per paper',
              'Deep methodology analysis across all selected works',
              'Per-paper strengths and weaknesses',
              'Points of consensus and conflict between studies',
              'Identified research gaps and open problems',
              'Recommendation on the most promising direction',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="text-mauve mt-0.5">›</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
