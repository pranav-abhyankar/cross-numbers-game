import React from 'react';
import '../styles/ValidationFeedback.css';

const ValidationFeedback = ({
  result,
  onClose,
  onNextLevel,
  onRetry,
  isFinalLevel = false,
  onRestart
}) => {
  if (!result) return null;

  const { valid, errors = [], numbers, message } = result;

  return (
    <div className="validation-overlay">
      <div className="validation-modal">
        {/* TITLE */}
        <h2 className="validation-title">
          {valid
            ? isFinalLevel
              ? 'Congratulations 🎉'
              : 'Correct'
            : 'Try Again'}
        </h2>

        {/* MESSAGE */}
        <p className="validation-message">
          {message ||
            (valid
              ? isFinalLevel
                ? 'You have successfully completed all levels.'
                : 'Good work. You can move to the next level.'
              : 'Some conditions are not satisfied.')}
        </p>

        {/* STAR INFO */}
        {valid && (
          <div className="star-reward">
            ⭐ Stars added
          </div>
        )}

        {/* NUMBERS */}
        {numbers && (
          <div className="numbers-display">
            <div className="number-box">
              <span className="number-label">Number 1</span>
              <p className="number-value">{numbers.number1}</p>
            </div>

            <div className="number-box">
              <span className="number-label">Number 2</span>
              <p className="number-value">{numbers.number2}</p>
            </div>
          </div>
        )}

        {/* ERRORS */}
        {!valid && errors.length > 0 && (
          <div className="error-box">
            <ul className="error-list">
              {errors.map((error, idx) => (
                <li key={idx}>• {error}</li>
              ))}
            </ul>
          </div>
        )}

        {/* ACTIONS */}
        <div className="validation-buttons">
          {valid && !isFinalLevel && onNextLevel && (
            <button onClick={onNextLevel} className="btn-next">
              Next Level
            </button>
          )}

          {valid && isFinalLevel && onRestart && (
            <button onClick={onRestart} className="btn-restart">
              Restart Game
            </button>
          )}

          {!valid && onRetry && (
            <button onClick={onRetry} className="btn-retry">
              Try Again
            </button>
          )}

          <button onClick={onClose} className="btn-close">
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ValidationFeedback;
