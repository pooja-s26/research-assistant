import React from 'react';

export default function Spinner({ size = 'md', label = 'Loading...' }) {
  const sizes = { sm: 'w-4 h-4', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-8" role="status" aria-label={label}>
      <div
        className={`${sizes[size]} rounded-full border-2 border-surface2 border-t-mauve animate-spin`}
      />
      <p className="text-subtext0 text-sm">{label}</p>
    </div>
  );
}
