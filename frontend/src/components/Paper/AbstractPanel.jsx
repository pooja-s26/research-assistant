import React, { useState } from 'react';
import { AlignLeft, ChevronDown, ChevronUp } from 'lucide-react';

const COLLAPSE_THRESHOLD = 600; // chars

export default function AbstractPanel({ abstract, tldr }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = abstract && abstract.length > COLLAPSE_THRESHOLD;
  const displayText = isLong && !expanded ? abstract.slice(0, COLLAPSE_THRESHOLD) + '…' : abstract;

  return (
    <div className="bg-surface0 border border-surface1 rounded-xl p-5 space-y-3">
      <div className="flex items-center gap-2">
        <AlignLeft size={15} className="text-subtext0" />
        <h2 className="text-sm font-semibold text-subtext1 uppercase tracking-wide">Abstract</h2>
      </div>

      {tldr && (
        <div className="bg-mauve/10 border border-mauve/20 rounded-lg px-3 py-2">
          <span className="text-xs font-semibold text-mauve">TL;DR · </span>
          <span className="text-sm text-subtext1">{tldr}</span>
        </div>
      )}

      {abstract ? (
        <div className="space-y-2">
          <p className="text-sm text-subtext1 leading-relaxed">{displayText}</p>
          {isLong && (
            <button
              onClick={() => setExpanded((v) => !v)}
              className="flex items-center gap-1 text-xs text-mauve hover:underline"
            >
              {expanded ? (
                <><ChevronUp size={13} /> Show less</>
              ) : (
                <><ChevronDown size={13} /> Show full abstract</>
              )}
            </button>
          )}
        </div>
      ) : (
        <p className="text-sm text-subtext0 italic">No abstract available for this paper.</p>
      )}
    </div>
  );
}
