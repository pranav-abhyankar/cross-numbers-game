// src/hooks/useValidation.js
import { useState, useCallback } from 'react';
import { validatePuzzle } from '../utils/validator';

export const useValidation = (level) => {
  const [validationResult, setValidationResult] = useState(null);
  const [conditionValidations, setConditionValidations] = useState({});

  const validateCurrentState = useCallback((cellValues) => {
    const result = validatePuzzle(level.grid, cellValues, level.conditions);
    setValidationResult(result);
    
    // Update individual condition validations
    if (result.conditionResults) {
      const validations = {};
      result.conditionResults.forEach((condResult, idx) => {
        validations[idx] = condResult;
      });
      setConditionValidations(validations);
    }
    
    return result;
  }, [level]);

  const clearValidation = useCallback(() => {
    setValidationResult(null);
    setConditionValidations({});
  }, []);

  const checkPartialValidation = useCallback((cellValues) => {
    // For real-time feedback as user fills
    const allFilled = Object.keys(cellValues).length === level.grid.cells.length;
    
    if (allFilled) {
      return validateCurrentState(cellValues);
    }
    
    return { partial: true, allFilled: false };
  }, [level, validateCurrentState]);

  return {
    validationResult,
    conditionValidations,
    validateCurrentState,
    clearValidation,
    checkPartialValidation
  };
};
