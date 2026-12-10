import React, { createContext, useContext, useState, useCallback } from 'react';

const PaperSelectionContext = createContext(null);

const MAX_SELECTION = 8;

export function PaperSelectionProvider({ children }) {
  const [selectedPapers, setSelectedPapers] = useState([]);

  const addPaper = useCallback((paper) => {
    setSelectedPapers((prev) => {
      if (prev.find((p) => p.id === paper.id)) return prev;
      if (prev.length >= MAX_SELECTION) return prev;
      return [...prev, paper];
    });
  }, []);

  const removePaper = useCallback((paperId) => {
    setSelectedPapers((prev) => prev.filter((p) => p.id !== paperId));
  }, []);

  const togglePaper = useCallback((paper) => {
    setSelectedPapers((prev) => {
      const exists = prev.find((p) => p.id === paper.id);
      if (exists) return prev.filter((p) => p.id !== paper.id);
      if (prev.length >= MAX_SELECTION) return prev;
      return [...prev, paper];
    });
  }, []);

  const clearSelection = useCallback(() => setSelectedPapers([]), []);

  const isSelected = useCallback(
    (paperId) => selectedPapers.some((p) => p.id === paperId),
    [selectedPapers]
  );

  return (
    <PaperSelectionContext.Provider
      value={{
        selectedPapers,
        addPaper,
        removePaper,
        togglePaper,
        clearSelection,
        isSelected,
        selectionCount: selectedPapers.length,
        canAddMore: selectedPapers.length < MAX_SELECTION,
      }}
    >
      {children}
    </PaperSelectionContext.Provider>
  );
}

export function usePaperSelection() {
  const ctx = useContext(PaperSelectionContext);
  if (!ctx) throw new Error('usePaperSelection must be used within PaperSelectionProvider');
  return ctx;
}
