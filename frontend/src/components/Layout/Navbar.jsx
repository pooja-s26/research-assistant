import React from 'react';
import { NavLink } from 'react-router-dom';
import { BookOpen, Search } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-mantle border-b border-surface1 shadow-sm">
      <div className="container mx-auto px-4 max-w-7xl flex items-center justify-between h-14">
        <NavLink to="/search" className="flex items-center gap-2 group">
          <div className="bg-mauve rounded-lg p-1.5 group-hover:bg-lavender transition-colors">
            <BookOpen size={18} className="text-base" />
          </div>
          <span className="font-bold text-text text-sm hidden sm:block">
            Research<span className="text-mauve">AI</span>
          </span>
        </NavLink>

        <nav className="flex items-center gap-1">
          <NavLink
            to="/search"
            className={({ isActive }) =>
              `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-surface1 text-mauve'
                  : 'text-subtext1 hover:text-text hover:bg-surface0'
              }`
            }
          >
            <Search size={15} />
            <span className="hidden sm:block">Search</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
