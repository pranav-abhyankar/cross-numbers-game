// src/data/puzzleSchema.js
const puzzleSchema = {
  levelId: "Q1",
  difficulty: "easy",
  score: 0,
  maxScore: 7,
  instruction: "Make any 2 numbers in the cross-number using the digits given below.",
  conditions: [],
  grid: {
    rows: 3,
    cols: 5,
    cells: [
      { row: 0, col: 2, type: "input", label: "Number 1", position: "top" },
      { row: 1, col: 2, type: "input", label: null },
      { row: 2, col: 0, type: "input", label: "Number 2", position: "left" },
      { row: 2, col: 1, type: "input", label: null },
      { row: 2, col: 2, type: "input", label: null },
      { row: 2, col: 3, type: "input", label: null },
      { row: 3, col: 2, type: "input", label: null }
    ]
  },
  availableDigits: [8, 2, 3, 1, 9, 7, 6],
  solutions: {
    number1: "8231",
    number2: "9736"
  }
};

export default puzzleSchema;
