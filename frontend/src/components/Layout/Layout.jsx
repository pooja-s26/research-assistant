import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar.jsx';
import SelectionBar from './SelectionBar.jsx';

export default function Layout() {
  return (
    <div className="min-h-screen bg-base text-text flex flex-col">
      <Navbar />
      <SelectionBar />
      <main className="flex-1 container mx-auto px-4 py-6 max-w-7xl">
        <Outlet />
      </main>
      <footer className="border-t border-surface1 py-4 text-center text-xs text-subtext0">
        AI Research Paper Assistant &mdash; Powered by{' '}
        <a
          href="https://www.semanticscholar.org"
          target="_blank"
          rel="noreferrer"
          className="text-mauve hover:underline"
        >
          Semantic Scholar
        </a>{' '}
        &amp; OpenAI
      </footer>
    </div>
  );
}
