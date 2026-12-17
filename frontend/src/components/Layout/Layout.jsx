import React from 'react';
import { Outlet } from 'react-router-dom';
import { BookOpen } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export default function Layout() {
  return (
    <div style={{ minHeight: '100vh', background: '#1e1e2e', color: '#cdd6f4', fontFamily: 'Inter, system-ui, sans-serif' }}>
      {/* Navbar */}
      <header style={{ background: '#181825', borderBottom: '1px solid #45475a', padding: '0 24px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 50 }}>
        <NavLink to="/search" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none' }}>
          <div style={{ background: '#cba6f7', borderRadius: '8px', padding: '6px', display: 'flex' }}>
            <BookOpen size={18} color="#1e1e2e" />
          </div>
          <span style={{ fontWeight: 700, color: '#cdd6f4', fontSize: '15px' }}>
            Research<span style={{ color: '#cba6f7' }}>AI</span>
          </span>
        </NavLink>
        <NavLink to="/search" style={{ color: '#cba6f7', textDecoration: 'none', fontSize: '14px', fontWeight: 500 }}>
          Search Papers
        </NavLink>
      </header>

      {/* Main content */}
      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '32px 16px' }}>
        <Outlet />
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid #45475a', padding: '16px', textAlign: 'center', fontSize: '12px', color: '#a6adc8' }}>
        AI Research Paper Assistant — Powered by{' '}
        <a href="https://www.semanticscholar.org" target="_blank" rel="noreferrer" style={{ color: '#cba6f7' }}>
          Semantic Scholar
        </a>
      </footer>
    </div>
  );
}
