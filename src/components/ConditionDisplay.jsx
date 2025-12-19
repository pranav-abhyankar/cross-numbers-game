// src/components/ConditionDisplay.jsx
import React from 'react';
import '../styles/ConditionDisplay.css';

const ConditionDisplay = ({ conditions, validationResults = {} }) => {
  return (
    <div className="condition-display">
      <h3 className="condition-title">Conditions to Satisfy:</h3>
      <div className="condition-list">
        {conditions.map((condition, idx) => {
          const isValidated = validationResults[idx];
          const isValid = isValidated?.valid;
          
          return (
            <div 
              key={idx} 
              className={`condition-item ${
                isValidated 
                  ? isValid 
                    ? 'condition-valid' 
                    : 'condition-invalid'
                  : 'condition-pending'
              }`}
            >
              {isValidated && (
                <span className={`condition-icon ${isValid ? 'icon-check' : 'icon-cross'}`}>
                  {isValid ? '✓' : '✗'}
                </span>
              )}
              <div className="condition-content">
                <div className="condition-header">
                  <span className="condition-number">{idx + 1}</span>
                  <span className="condition-type">
                    {condition.type.replace('_', ' ').toUpperCase()}
                  </span>
                </div>
                <p className="condition-description">{condition.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ConditionDisplay;
