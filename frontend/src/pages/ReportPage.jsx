import React, { useState } from 'react';
import { FileText, ArrowRight } from 'lucide-react';
import ReportConfig from '../components/Report/ReportConfig.jsx';
import ReportPaperList from '../components/Report/ReportPaperList.jsx';
import ReportViewer from '../components/Report/ReportViewer.jsx';
import Spinner from '../components/UI/Spinner.jsx';
import ErrorMessage from '../components/UI/ErrorMessage.jsx';
import { generateReport } from '../lib/api.js';
import { useAsync } from '../lib/hooks.js';
import { usePaperSelection } from '../context/PaperSelectionContext.jsx';
import toast from 'react-hot-toast';

const DEFAULT_CONFIG = {
  reportType: 'literature-review',
  audience: 'researchers',
  topic: '',
};

export default function ReportPage() {
  const { selectedPapers } = usePaperSelection();
  const { run, loading, error, data, reset } = useAsync(generateReport);
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [hasRun, setHasRun] = useState(false);

  async function handleGenerate() {
    if (selectedPapers.length === 0) {
      toast.error('Select at least 1 paper to generate a report.');
      return;
    }
    reset();
    setHasRun(true);
    try {
      await run({
        papers: selectedPapers,
        reportType: config.reportType,
        topic: config.topic,
        audience: config.audience,
      });
      toast.success('Report generated!');
    } catch {
      toast.error('Report generation failed. Check the backend is running.');
    }
  }

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <div className="bg-green/20 rounded-lg p-2">
          <FileText size={20} className="text-green" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-text">Research Report Generator</h1>
          <p className="text-sm text-subtext0">
            Generate a full academic report from your selected papers — literature review,
            state-of-the-art analysis, gap analysis, or executive summary.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: config + paper list */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-surface0 border border-surface1 rounded-xl p-5 space-y-5">
            <ReportPaperList />
          </div>

          <div className="bg-surface0 border border-surface1 rounded-xl p-5 space-y-5">
            <ReportConfig config={config} onChange={setConfig} />

            <button
              onClick={handleGenerate}
              disabled={loading || selectedPapers.length === 0}
              className="w-full btn-primary py-3 font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                'Generating report…'
              ) : (
                <>
                  Generate Report
                  <ArrowRight size={16} />
                </>
              )}
            </button>

            {selectedPapers.length === 0 && (
              <p className="text-xs text-subtext0 text-center">
                Select papers from the Search page to get started.
              </p>
            )}
          </div>
        </div>

        {/* Right: report output */}
        <div className="lg:col-span-2 space-y-4">
          {loading && (
            <div className="bg-surface0 border border-surface1 rounded-xl p-10">
              <Spinner label="Generating report with AI… this may take 30–60 seconds." />
            </div>
          )}

          {!loading && error && (
            <ErrorMessage message={error} onRetry={handleGenerate} />
          )}

          {!loading && data && (
            <ReportViewer result={data} onRegenerate={handleGenerate} />
          )}

          {/* Placeholder when nothing has been generated */}
          {!hasRun && !loading && (
            <div className="bg-surface0 border border-surface1 rounded-xl p-8 space-y-4">
              <h3 className="text-sm font-semibold text-subtext1">What you'll get</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { type: 'Literature Review', desc: 'Introduction, background, methodology overview, findings, discussion, future directions, and full references.' },
                  { type: 'State of the Art', desc: 'Current best approaches and benchmarks, with a progress analysis on the research frontier.' },
                  { type: 'Research Gap Analysis', desc: 'Systematic identification of open problems, unresolved questions, and high-potential research directions.' },
                  { type: 'Executive Summary', desc: 'Plain-language overview for non-technical stakeholders — decision-makers, managers, and investors.' },
                ].map(({ type, desc }) => (
                  <div key={type} className="bg-mantle rounded-lg p-3 border border-surface1 space-y-1">
                    <p className="text-xs font-semibold text-text">{type}</p>
                    <p className="text-xs text-subtext0 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-surface1">
                <p className="text-xs text-subtext0">
                  All reports are formatted in Markdown with IEEE-style citations, a full
                  reference list, and can be exported as <code className="text-peach">.md</code> or <code className="text-peach">.json</code>.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
