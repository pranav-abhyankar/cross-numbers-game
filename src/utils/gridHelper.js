// src/utils/gridHelper.js

export const createGridMatrix = (grid) => {
  const matrix = Array(grid.rows).fill(null).map(() => 
    Array(grid.cols).fill(null)
  );
  
  grid.cells.forEach((cell, idx) => {
    matrix[cell.row][cell.col] = { ...cell, index: idx };
  });
  
  return matrix;
};

export const getCellKey = (row, col) => `${row}-${col}`;

export const parseCellKey = (key) => {
  const [row, col] = key.split('-').map(Number);
  return { row, col };
};

export const getNumberCells = (grid, numberGroup) => {
  return grid.cells
    .filter(cell => cell.numberGroup === numberGroup || cell.numberGroup === 'both')
    .sort((a, b) => {
      // Sort vertical cells by row, horizontal by column
      if (numberGroup === 1) return a.row - b.row;
      return a.col - b.col;
    });
};

export const extractNumberFromGrid = (grid, cellValues, numberGroup) => {
  const cells = getNumberCells(grid, numberGroup);
  
  return cells
    .map(cell => {
      const key = getCellKey(cell.row, cell.col);
      return cellValues[key] || '';
    })
    .join('');
};

export const getAdjacentCells = (row, col, grid) => {
  const adjacent = [];
  const directions = [
    [-1, 0], // up
    [1, 0],  // down
    [0, -1], // left
    [0, 1]   // right
  ];
  
  directions.forEach(([dRow, dCol]) => {
    const newRow = row + dRow;
    const newCol = col + dCol;
    
    if (newRow >= 0 && newRow < grid.rows && newCol >= 0 && newCol < grid.cols) {
      const cell = grid.cells.find(c => c.row === newRow && c.col === newCol);
      if (cell) {
        adjacent.push({ ...cell, key: getCellKey(newRow, newCol) });
      }
    }
  });
  
  return adjacent;
};

export const isGridComplete = (grid, cellValues) => {
  return grid.cells.every(cell => {
    const key = getCellKey(cell.row, cell.col);
    return cellValues[key] !== undefined && cellValues[key] !== '';
  });
};

export const getEmptyCells = (grid, cellValues) => {
  return grid.cells.filter(cell => {
    const key = getCellKey(cell.row, cell.col);
    return !cellValues[key];
  }).map(cell => getCellKey(cell.row, cell.col));
};
