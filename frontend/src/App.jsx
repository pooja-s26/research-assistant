import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout/Layout.jsx';
import SearchPage from './pages/SearchPage.jsx';
import PaperDetailPage from './pages/PaperDetailPage.jsx';
import ComparePage from './pages/ComparePage.jsx';
import ReportPage from './pages/ReportPage.jsx';
import { PaperSelectionProvider } from './context/PaperSelectionContext.jsx';

export default function App() {
  return (
    <PaperSelectionProvider>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/search" replace />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="paper/:paperId" element={<PaperDetailPage />} />
          <Route path="compare" element={<ComparePage />} />
          <Route path="report" element={<ReportPage />} />
          <Route path="*" element={<Navigate to="/search" replace />} />
        </Route>
      </Routes>
    </PaperSelectionProvider>
  );
}
