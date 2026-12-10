import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, Search, GitCompare, FileText } from 'lucide-react';
import { usePaperSelection } from '../../context/PaperSelectionContext.jsx';

const NAV_ITEMS = [
  { to: '/search', label: 'Search', icon: Search },
  { to: '/compare', label: 'Compare', icon: GitCompare },
  { to: '/report', label: 'Report', icon: FileText },
];

export default function Navbar() {
  const { selectionCount } = usePaperSelection();

  return (
    <header className="sticky top-0 z-50 bg-mantle border-b border-surface1 shadow-sm">
      <div className="container mx-auto px-4 max-w-7xl flex items-center justify-between h-14">
        {/* Logo */}
        <NavLink to="/search" className="flex items-center gap-2 group">
          <div className="bg-mauve rounded-lg p-1.5 group-hover:bg-lavender transition-colors">
            <BookOpen size={18} className="text-base" />
          </div>
          <span className="font-bold text-text text-sm hidden sm:block">
            Research<span className="text-mauve">AI</span>
          </span>
        </NavLink>

        {/* Nav links */}
        <nav className="flex items-center gap-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-surface1 text-mauve'
                    : 'text-subtext1 hover:text-text hover:bg-surface0'
                }`
              }
            >
              <Icon size={15} />
              <span className="hidden sm:block">{label}</span>
              {to === '/compare' && selectionCount > 0 && (
                <span className="bg-mauve text-base text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center leading-none">
                  {selectionCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
