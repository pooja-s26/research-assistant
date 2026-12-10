import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="rounded-xl border border-red/30 bg-red/10 p-4 flex items-start gap-3">
      <AlertCircle size={18} className="text-red shrink-0 mt-0.5" />
      <div className="flex-1 min-w-0">
        <p className="text-sm text-red font-medium">Error</p>
        <p className="text-sm text-subtext1 mt-0.5">{message}</p>
      </div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="shrink-0 flex items-center gap-1 text-xs text-subtext0 hover:text-text transition-colors"
        >
          <RefreshCw size={13} />
          Retry
        </button>
      )}
    </div>
  );
}
