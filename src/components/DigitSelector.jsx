// src/components/DigitSelector.jsx
import React from 'react';
import '../styles/DigitSelector.css';

const DigitSelector = ({ digits, usedDigits }) => {
  const handleDragStart = (e, digit) => {
    if (usedDigits.includes(digit)) {
      e.preventDefault();
      return;
    }
    e.dataTransfer.setData('digit', digit);
  };

  return (
    <div className="digit-selector-container">
      <p className="digit-selector-label">
        Drag a digit and drop it into the grid
      </p>

      <div className="digit-selector">
        {digits.map((digit) => {
          const isUsed = usedDigits.includes(digit);

          return (
            <div
              key={digit}
              className={`digit-box ${isUsed ? 'digit-box-disabled' : ''}`}
              draggable={!isUsed}
              onDragStart={(e) => handleDragStart(e, digit)}
            >
              {digit}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DigitSelector;
