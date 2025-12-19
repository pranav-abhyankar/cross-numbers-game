// src/components/LevelHeader.jsx
import React from 'react';
import '../styles/LevelHeader.css';

const LevelHeader = ({ levelId, totalStars, animateStars }) => {
  return (
    <div className="level-header">
      <div className="level-header-left">
        <div className="level-avatar">
          <span>{levelId}</span>
        </div>

        <div className="level-info">
          <h1 className="level-title">Level {levelId}</h1>
          <p className="level-subtitle">Cross Number Puzzle</p>
        </div>
      </div>

      <div className="level-header-right">
        <div
          className={`star-display ${
            animateStars ? 'star-animate' : ''
          }`}
        >
          <span className="star-icon">⭐</span>
          <span className="star-count">{totalStars}</span>
        </div>
      </div>
    </div>
  );
};

export default LevelHeader;
