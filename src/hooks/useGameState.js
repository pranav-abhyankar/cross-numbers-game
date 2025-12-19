import { useState, useCallback } from 'react';

export const useGameState = (initialLevel) => {
  const [currentLevel, setCurrentLevel] = useState(initialLevel);
  const [cellValues, setCellValues] = useState({});
  const [usedDigits, setUsedDigits] = useState([]);
  const [selectedCell, setSelectedCell] = useState(null);
  const [score, setScore] = useState(0);

  const handleCellClick = useCallback((cellKey) => {
    setSelectedCell(cellKey);
  }, []);

  const setCellValue = useCallback((cellKey, digit) => {
    if (!cellKey) return;

    if (cellValues[cellKey]) {
      const oldDigit = cellValues[cellKey];
      setUsedDigits(prev => prev.filter(d => d !== oldDigit));
    }

    setCellValues(prev => ({
      ...prev,
      [cellKey]: digit
    }));
    
    setUsedDigits(prev => [...prev, digit]);
  }, [cellValues]);

  const handleDigitSelect = useCallback((digit) => {
    if (selectedCell) {
      setCellValue(selectedCell, digit);
      setSelectedCell(null);
    }
  }, [selectedCell, setCellValue]);

  const clearCell = useCallback((cellKey) => {
    const digit = cellValues[cellKey];
    if (digit) {
      setUsedDigits(prev => prev.filter(d => d !== digit));
      setCellValues(prev => {
        const newValues = { ...prev };
        delete newValues[cellKey];
        return newValues;
      });
    }
  }, [cellValues]);

  const resetLevel = useCallback(() => {
    setCellValues({});
    setUsedDigits([]);
    setSelectedCell(null);
    setScore(0);
  }, []);

  return {
    currentLevel,
    cellValues,
    usedDigits,
    selectedCell,
    score,
    setCurrentLevel,
    setScore,
    handleCellClick,
    handleDigitSelect,
    setCellValue,
    clearCell,
    resetLevel
  };
};
