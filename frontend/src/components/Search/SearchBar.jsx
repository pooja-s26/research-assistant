import React, { useRef, useEffect } from 'react';
import { Search, X, Loader2 } from 'lucide-react';

export default function SearchBar({ value, onChange, onSubmit, loading, placeholder }) {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  function handleKeyDown(e) {
    if (e.key === 'Enter') onSubmit();
    if (e.key === 'Escape') onChange('');
  }

  return (
    <div className="relative">
      <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
        {loading ? (
          <Loader2 size={18} className="text-subtext0 animate-spin" />
        ) : (
          <Search size={18} className="text-subtext0" />
        )}
      </div>
      <input
        ref={inputRef}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder || 'Search papers by title, topic, or author…'}
        className="w-full bg-surface0 border border-surface2 rounded-xl pl-11 pr-11 py-3.5 text-text placeholder-subtext0 text-sm focus:outline-none focus:border-mauve focus:ring-1 focus:ring-mauve transition-colors"
      />
      {value && (
        <button
          onClick={() => onChange('')}
          className="absolute inset-y-0 right-4 flex items-center text-subtext0 hover:text-text transition-colors"
          aria-label="Clear search"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
}
