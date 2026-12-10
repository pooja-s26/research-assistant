import React from 'react';
import {
  BookOpen, BarChart2, Search, Briefcase,
  Users, GraduationCap, Building2, Globe,
} from 'lucide-react';

const REPORT_TYPES = [
  {
    id: 'literature-review',
    label: 'Literature Review',
    icon: BookOpen,
    description: 'Comprehensive survey of research with background, methodology, and synthesis',
  },
  {
    id: 'state-of-the-art',
    label: 'State of the Art',
    icon: BarChart2,
    description: 'Current best approaches, benchmarks, and progress on the research frontier',
  },
  {
    id: 'research-gap',
    label: 'Research Gap Analysis',
    icon: Search,
    description: 'Identify what is missing, open problems, and promising future directions',
  },
  {
    id: 'executive',
    label: 'Executive Summary',
    icon: Briefcase,
    description: 'Non-technical summary for stakeholders, decision-makers, or managers',
  },
];

const AUDIENCES = [
  { id: 'researchers', label: 'Researchers', icon: GraduationCap },
  { id: 'students',   label: 'Students',    icon: Users },
  { id: 'industry',   label: 'Industry',    icon: Building2 },
  { id: 'general',    label: 'General',     icon: Globe },
];

export default function ReportConfig({ config, onChange }) {
  function set(key, value) {
    onChange({ ...config, [key]: value });
  }

  return (
    <div className="space-y-6">
      {/* Topic input */}
      <div className="space-y-2">
        <label className="text-xs text-subtext0 font-medium uppercase tracking-wide">
          Report Title / Topic <span className="text-subtext0 font-normal normal-case">(optional)</span>
        </label>
        <input
          type="text"
          value={config.topic || ''}
          onChange={(e) => set('topic', e.target.value)}
          placeholder="e.g. Advances in Large Language Models 2020–2024"
          className="w-full bg-surface0 border border-surface2 rounded-xl px-4 py-3 text-sm text-text placeholder-subtext0 focus:outline-none focus:border-mauve focus:ring-1 focus:ring-mauve transition-colors"
        />
      </div>

      {/* Report type */}
      <div className="space-y-2">
        <label className="text-xs text-subtext0 font-medium uppercase tracking-wide">
          Report Type
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {REPORT_TYPES.map(({ id, label, icon: Icon, description }) => {
            const active = config.reportType === id;
            return (
              <button
                key={id}
                onClick={() => set('reportType', id)}
                className={`flex items-start gap-3 text-left p-3 rounded-xl border transition-all ${
                  active
                    ? 'bg-mauve/10 border-mauve'
                    : 'bg-surface0 border-surface1 hover:border-surface2 hover:bg-surface1'
                }`}
              >
                <div className={`shrink-0 mt-0.5 ${active ? 'text-mauve' : 'text-subtext0'}`}>
                  <Icon size={16} />
                </div>
                <div className="min-w-0">
                  <p className={`text-sm font-medium ${active ? 'text-mauve' : 'text-text'}`}>
                    {label}
                  </p>
                  <p className="text-xs text-subtext0 leading-snug mt-0.5">{description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Audience */}
      <div className="space-y-2">
        <label className="text-xs text-subtext0 font-medium uppercase tracking-wide">
          Target Audience
        </label>
        <div className="flex flex-wrap gap-2">
          {AUDIENCES.map(({ id, label, icon: Icon }) => {
            const active = config.audience === id;
            return (
              <button
                key={id}
                onClick={() => set('audience', id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-lg border text-sm font-medium transition-all ${
                  active
                    ? 'bg-mauve/10 border-mauve text-mauve'
                    : 'bg-surface0 border-surface1 text-subtext1 hover:border-surface2 hover:text-text'
                }`}
              >
                <Icon size={14} />
                {label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
