import React, { useState } from 'react';
import { SlidersHorizontal, ChevronDown, ChevronUp } from 'lucide-react';

const CURRENT_YEAR = new Date().getFullYear();

const FIELD_OPTIONS = [
  'Computer Science',
  'Medicine',
  'Biology',
  'Physics',
  'Mathematics',
  'Chemistry',
  'Engineering',
  'Psychology',
  'Economics',
  'Environmental Science',
];

const RESULTS_OPTIONS = [5, 10, 15, 20, 25];

export default function SearchFilters({ filters, onChange }) {
  const [open, setOpen] = useState(false);

  function update(key, value) {
    onChange({ ...filters, [key]: value });
  }

  function toggleField(field) {
    const current = filters.fields || [];
    const updated = current.includes(field)
      ? current.filter((f) => f !== field)
      : [...current, field];
    update('fields', updated);
  }

  const hasActiveFilters =
    filters.yearFrom ||
    filters.yearTo ||
    (filters.fields && filters.fields.length > 0) ||
    filters.limit !== 10;

  return (
    <div className="bg-surface0 border border-surface1 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 text-sm text-subtext1 hover:text-text transition-colors"
      >
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={15} />
          <span>Filters</span>
          {hasActiveFilters && (
            <span className="bg-mauve text-base text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center">
              !
            </span>
          )}
        </div>
        {open ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
      </button>

      {open && (
        <div className="border-t border-surface1 px-4 py-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Year range */}
          <div className="space-y-2">
            <label className="text-xs text-subtext0 font-medium uppercase tracking-wide">
              Year Range
            </label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={1950}
                max={CURRENT_YEAR}
                value={filters.yearFrom || ''}
                onChange={(e) => update('yearFrom', e.target.value ? Number(e.target.value) : undefined)}
                placeholder="From"
                className="w-full bg-mantle border border-surface2 rounded-lg px-3 py-1.5 text-sm text-text placeholder-subtext0 focus:outline-none focus:border-mauve"
              />
              <span className="text-subtext0 text-xs shrink-0">–</span>
              <input
                type="number"
                min={1950}
                max={CURRENT_YEAR}
                value={filters.yearTo || ''}
                onChange={(e) => update('yearTo', e.target.value ? Number(e.target.value) : undefined)}
                placeholder="To"
                className="w-full bg-mantle border border-surface2 rounded-lg px-3 py-1.5 text-sm text-text placeholder-subtext0 focus:outline-none focus:border-mauve"
              />
            </div>
          </div>

          {/* Results per page */}
          <div className="space-y-2">
            <label className="text-xs text-subtext0 font-medium uppercase tracking-wide">
              Results
            </label>
            <div className="flex gap-1.5 flex-wrap">
              {RESULTS_OPTIONS.map((n) => (
                <button
                  key={n}
                  onClick={() => update('limit', n)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    (filters.limit || 10) === n
                      ? 'bg-mauve text-base'
                      : 'bg-mantle text-subtext1 hover:text-text border border-surface2'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Field of study */}
          <div className="space-y-2 sm:col-span-1">
            <label className="text-xs text-subtext0 font-medium uppercase tracking-wide">
              Fields of Study
            </label>
            <div className="flex flex-wrap gap-1.5">
              {FIELD_OPTIONS.map((field) => {
                const active = (filters.fields || []).includes(field);
                return (
                  <button
                    key={field}
                    onClick={() => toggleField(field)}
                    className={`px-2 py-1 rounded-lg text-xs font-medium transition-colors ${
                      active
                        ? 'bg-mauve text-base'
                        : 'bg-mantle text-subtext1 hover:text-text border border-surface2'
                    }`}
                  >
                    {field}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reset */}
          {hasActiveFilters && (
            <div className="sm:col-span-3 flex justify-end">
              <button
                onClick={() => onChange({ limit: 10, fields: [] })}
                className="text-xs text-subtext0 hover:text-red transition-colors"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
