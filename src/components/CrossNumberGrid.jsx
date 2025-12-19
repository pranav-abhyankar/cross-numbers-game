// src/components/CrossNumberGrid.jsx
import React from 'react';
import '../styles/CrossNumberGrid.css';

const CELL_SIZE = 80;
const GAP = 4;

const CrossNumberGrid = ({ grid, values, onDropDigit, onClearCell }) => {
  const wrapperStyle = {
    position: 'relative',
    width: grid.cols * CELL_SIZE + (grid.cols - 1) * GAP,
    margin: '40px auto'
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateRows: `repeat(${grid.rows}, ${CELL_SIZE}px)`,
    gridTemplateColumns: `repeat(${grid.cols}, ${CELL_SIZE}px)`,
    gap: GAP
  };

  // Build grid matrix
  const gridArray = Array(grid.rows)
    .fill(null)
    .map(() => Array(grid.cols).fill(null));

  grid.cells.forEach(cell => {
    gridArray[cell.row][cell.col] = cell;
  });

  // 🔹 Anchor cells
  const verticalCells = grid.cells.filter(
    c => c.numberGroup === 1 || c.numberGroup === 'both'
  );
  const horizontalCells = grid.cells.filter(
    c => c.numberGroup === 2 || c.numberGroup === 'both'
  );

  const topVertical = verticalCells.reduce(
    (a, b) => (a.row < b.row ? a : b)
  );
  const leftHorizontal = horizontalCells.reduce(
    (a, b) => (a.col < b.col ? a : b)
  );

  const handleDrop = (e, cellKey, hasValue) => {
    e.preventDefault();
    if (hasValue) return;

    const digit = e.dataTransfer.getData('digit');
    if (!digit) return;

    onDropDigit(cellKey, Number(digit));
  };

  return (
    <div style={wrapperStyle}>
      {/* 🔹 Number 1 – ABOVE vertical */}
      <div
        className="number-label-outside vertical"
        style={{
          top:
            topVertical.row * (CELL_SIZE + GAP) -
            36,
          left:
            topVertical.col * (CELL_SIZE + GAP) +
            CELL_SIZE / 2
        }}
      >
        Number 1
      </div>

      {/* 🔹 Number 2 – LEFT of horizontal */}
      <div
        className="number-label-outside horizontal"
        style={{
          top:
            leftHorizontal.row * (CELL_SIZE + GAP) +
            CELL_SIZE / 2,
          left:
            leftHorizontal.col * (CELL_SIZE + GAP) -
            70
        }}
      >
        Number 2
      </div>

      {/* GRID */}
      <div style={gridStyle} className="cross-number-grid">
        {gridArray.map((row, rowIdx) =>
          row.map((cell, colIdx) => {
            if (!cell) {
              return (
                <div
                  key={`${rowIdx}-${colIdx}`}
                  className="grid-empty-cell"
                />
              );
            }

            const cellKey = `${rowIdx}-${colIdx}`;
            const value = values[cellKey];

            return (
              <div
                key={cellKey}
                className={`grid-cell ${
                  value ? 'grid-cell-filled' : ''
                }`}
                onDragOver={e =>
                  !value && e.preventDefault()
                }
                onDrop={e =>
                  handleDrop(
                    e,
                    cellKey,
                    Boolean(value)
                  )
                }
                onClick={() =>
                  value && onClearCell(cellKey)
                }
              >
                {value}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default CrossNumberGrid;
