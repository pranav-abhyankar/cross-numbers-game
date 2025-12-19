// src/App.jsx
import React, { useState } from 'react';
import CrossNumberGrid from './components/CrossNumberGrid';
import DigitSelector from './components/DigitSelector';
import LevelHeader from './components/LevelHeader';
import ConditionDisplay from './components/ConditionDisplay';
import IntroOverlay from './components/IntroOverlay';
import ValidationFeedback from './components/ValidationFeedback';
import { useGameState } from './hooks/useGameState';
import { useValidation } from './hooks/useValidation';
import { levels } from './data/levels';
import './App.css';

function App() {
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const [showIntro, setShowIntro] = useState(true);
  const [totalStars, setTotalStars] = useState(0);
  const [animateStars, setAnimateStars] = useState(false);
  const [gameCompleted, setGameCompleted] = useState(false);

  const level = levels[currentLevelIdx];

  const {
    cellValues,
    usedDigits,
    setScore,
    setCellValue,
    clearCell,
    resetLevel
  } = useGameState(level);

  const {
    validationResult,
    conditionValidations,
    validateCurrentState,
    clearValidation
  } = useValidation(level);

  /* ---------- DROP ---------- */
  const handleDropDigit = (cellKey, digit) => {
    if (!usedDigits.includes(digit)) {
      setCellValue(cellKey, digit);
    }
  };

  /* ---------- SUBMIT ---------- */
  const handleSubmit = () => {
    const result = validateCurrentState(cellValues);
    if (result.valid) {
      setScore(level.maxScore);
    }
  };

  /* ---------- NEXT LEVEL ---------- */
  const handleNextLevel = () => {
    setTotalStars(prev => prev + level.stars);
    setAnimateStars(true);
    setTimeout(() => setAnimateStars(false), 600);

    clearValidation();
    resetLevel();

    if (currentLevelIdx < levels.length - 1) {
      setCurrentLevelIdx(prev => prev + 1);
      setShowIntro(false);
    } else {
      setGameCompleted(true);
    }
  };

  /* ---------- RESTART ---------- */
  const handleRestartGame = () => {
    setGameCompleted(false);
    setCurrentLevelIdx(0);
    setTotalStars(0);
    resetLevel();
    clearValidation();
    setShowIntro(true);
  };

  /* ---------- FINAL SCREEN ---------- */
  if (gameCompleted) {
    return (
      <div className="final-congrats-overlay">
        <div className="final-congrats-card">
          <h1>🎉 Congratulations!</h1>
          <p>You successfully completed all levels.</p>

          <div className="final-stars">
            {Array.from({ length: totalStars }).map((_, i) => (
              <span key={i}>⭐</span>
            ))}
          </div>

          <button className="btn-restart" onClick={handleRestartGame}>
            🔁 Restart Game
          </button>
        </div>
      </div>
    );
  }

  /* ---------- GAME UI ---------- */
  return (
    <div className="app-container">
      {showIntro && <IntroOverlay onClose={() => setShowIntro(false)} />}

      <LevelHeader
        levelId={level.id}
        totalStars={totalStars}
        animateStars={animateStars}
      />

      <div className="main-content">
        <h2 className="instruction-text">{level.instruction}</h2>

        {level.conditions.length > 0 && (
          <ConditionDisplay
            conditions={level.conditions}
            validationResults={conditionValidations}
          />
        )}

        <CrossNumberGrid
          grid={level.grid}
          values={cellValues}
          onDropDigit={handleDropDigit}
          onClearCell={clearCell}
        />

        <DigitSelector
          digits={level.availableDigits}
          usedDigits={usedDigits}
        />

        <div className="action-buttons">
          <button onClick={resetLevel} className="btn-action btn-reset">
            🔄 Reset
          </button>

          <button
            onClick={() => setShowIntro(true)}
            className="btn-action btn-help-action"
          >
            ❓ Help
          </button>

          <button
            onClick={handleSubmit}
            disabled={
              Object.keys(cellValues).length !== level.grid.cells.length
            }
            className="btn-action btn-submit"
          >
            ✓ Check Answer
          </button>
        </div>
      </div>

      {validationResult && (
        <ValidationFeedback
          result={validationResult}
          onClose={clearValidation}
          onNextLevel={validationResult.valid ? handleNextLevel : null}
        />
      )}
    </div>
  );
}

export default App;
