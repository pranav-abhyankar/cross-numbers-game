// src/components/IntroOverlay.jsx
import React, { useState } from 'react';
import '../styles/IntroOverlay.css';

const IntroOverlay = ({ onClose }) => {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <div className="intro-overlay">
      <div className="intro-modal">
        {!showHelp ? (
          <div className="intro-content">
            <div className="intro-icon">
              <svg
                width="80"
                height="80"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
            </div>

            <h2 className="intro-title">Cross Number Puzzle</h2>

            <p className="intro-text">
              Fill the cross-shaped grid with numbers using the provided digits.
              Each digit can only be used once!
            </p>

            <div className="intro-buttons">
              <button
                onClick={() => setShowHelp(true)}
                className="btn-help"
              >
                ❓ How to Play
              </button>

              <button
                onClick={onClose}
                className="btn-start"
              >
                Let&apos;s Start! 🚀
              </button>
            </div>
          </div>
        ) : (
          <div className="help-content">
            <div className="help-header">
              <h3 className="help-title">How to Play</h3>
              <button
                onClick={() => setShowHelp(false)}
                className="help-close"
              >
                ✕
              </button>
            </div>

            <div className="help-steps">
              <div className="help-step">
                <div className="step-number">1</div>
                <div>
                  <h4>Single Click Method</h4>
                  <p>
                    Click once on a digit, then click on an empty cell to place it there.
                  </p>
                </div>
              </div>

              <div className="help-step">
                <div className="step-number">2</div>
                <div>
                  <h4>Double Click & Drag Method</h4>
                  <p>
                    <strong>Double-click</strong> on a digit to pick it up,
                    then click on any cell to drop it there.
                  </p>
                </div>
              </div>

              <div className="help-step">
                <div className="step-number">3</div>
                <div>
                  <h4>Remove Digits</h4>
                  <p>
                    Click on a filled cell to remove the digit and make it available again.
                  </p>
                </div>
              </div>

              <div className="help-step">
                <div className="step-number">4</div>
                <div>
                  <h4>Form Two Numbers</h4>
                  <p>
                    Create Number 1 (vertical) and Number 2 (horizontal)
                    using all available digits.
                  </p>
                </div>
              </div>

              <div className="help-step">
                <div className="step-number">5</div>
                <div>
                  <h4>Satisfy Conditions</h4>
                  <p>
                    Some levels have special conditions like
                    &quot;no repeating digits&quot; — make sure to follow them!
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={onClose}
              className="btn-start-full"
            >
              Got it! Let&apos;s Play 🎮
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default IntroOverlay;
