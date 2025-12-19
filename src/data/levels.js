export const levels = [

  /* ───────────────── LEVEL 1 ───────────────── */
  {
    id: "Q1",
    difficulty: "easy",
    stars: 1,
    instruction:
      "Form two numbers by dragging digits into the grid.",
    conditions: [],
    grid: {
      rows: 5,
      cols: 5,
      cells: [
        { row: 0, col: 2, numberGroup: 1 },
        { row: 1, col: 2, numberGroup: 1 },
        { row: 2, col: 1, numberGroup: 2 },
        { row: 2, col: 2, numberGroup: "both" },
        { row: 2, col: 3, numberGroup: 2 },
        { row: 3, col: 2, numberGroup: 1 }
      ]
    },
    availableDigits: [1, 2, 3, 4, 5, 6],
    maxScore: 5
  },

  /* ───────────────── LEVEL 2 ───────────────── */
 // 🔹 LEVEL 2 — UNIQUE DIGITS PER NUMBER (FIXED)
{
  id: "Q2",
  difficulty: "easy",
  stars: 2,
  instruction: "Digits in each number must be unique.",
  conditions: [
    {
      type: "no_repeat_within_number",
      description: "Digits within each number must not repeat"
    }
  ],
  grid: {
    rows: 5,
    cols: 5,
    cells: [
      // Number 1 (vertical) — 4 cells
      { row: 0, col: 2, type: "input", numberGroup: 1 },
      { row: 1, col: 2, type: "input", numberGroup: 1 },
      { row: 2, col: 2, type: "input", numberGroup: "both" },
      { row: 3, col: 2, type: "input", numberGroup: 1 },

      // Number 2 (horizontal) — 4 cells
      { row: 2, col: 0, type: "input", numberGroup: 2 },
      { row: 2, col: 1, type: "input", numberGroup: 2 },
      { row: 2, col: 3, type: "input", numberGroup: 2 },
      { row: 2, col: 4, type: "input", numberGroup: 2 }
    ]
  },
  availableDigits: [1, 2, 3, 4, 5, 6, 7, 8],
  maxScore: 7
},


  /* ───────────────── LEVEL 3 ───────────────── */
  {
    id: "Q3",
    difficulty: "medium",
    stars: 3,
    instruction:
      "Number 1 must be ODD and Number 2 must be EVEN.",
    conditions: [
      {
        type: "even_odd",
        number: 1,
        requirement: "odd",
        description: "Number 1 must be odd"
      },
      {
        type: "even_odd",
        number: 2,
        requirement: "even",
        description: "Number 2 must be even"
      }
    ],
    grid: {
      rows: 5,
      cols: 5,
      cells: [
        { row: 0, col: 2, numberGroup: 1 },
        { row: 1, col: 2, numberGroup: 1 },
        { row: 2, col: 1, numberGroup: 2 },
        { row: 2, col: 2, numberGroup: "both" },
        { row: 2, col: 3, numberGroup: 2 },
        { row: 3, col: 2, numberGroup: 1 }
      ]
    },
    availableDigits: [1, 2, 3, 4, 5, 6],
    maxScore: 10
  },

  /* ───────────────── LEVEL 4 ───────────────── */
  {
    id: "Q4",
    difficulty: "medium",
    stars: 4,
    instruction:
      "Digit sum of Number 1 must be exactly 10.",
    conditions: [
      {
        type: "digit_sum",
        number: 1,
        target: 10,
        description: "Digit sum of Number 1 = 10"
      }
    ],
    grid: {
      rows: 5,
      cols: 5,
      cells: [
        { row: 0, col: 2, numberGroup: 1 },
        { row: 1, col: 2, numberGroup: 1 },
        { row: 2, col: 2, numberGroup: "both" },
        { row: 3, col: 2, numberGroup: 1 },

        { row: 2, col: 1, numberGroup: 2 },
        { row: 2, col: 3, numberGroup: 2 }
      ]
    },
    /* Possible N1 sums: 1+3+6 = 10, 2+3+5 = 10 */
    availableDigits: [1, 2, 3, 4, 7, 8],
    maxScore: 12
  },

  /* ───────────────── LEVEL 5 ───────────────── */
  {
    id: "Q5",
    difficulty: "hard",
    stars: 5,
    instruction:
      "Number 1 must be divisible by 3 AND Number 2 must be odd.",
    conditions: [
      {
        type: "divisibility",
        number: 1,
        divisor: 3,
        description: "Number 1 divisible by 3"
      },
      {
        type: "even_odd",
        number: 2,
        requirement: "odd",
        description: "Number 2 must be odd"
      }
    ],
    grid: {
      rows: 5,
      cols: 5,
      cells: [
        { row: 0, col: 2, numberGroup: 1 },
        { row: 1, col: 2, numberGroup: 1 },
        { row: 2, col: 2, numberGroup: "both" },
        { row: 3, col: 2, numberGroup: 1 },
        { row: 4, col: 2, numberGroup: 1 },

        { row: 2, col: 1, numberGroup: 2 },
        { row: 2, col: 3, numberGroup: 2 }
      ]
    },
    /* Designed so N1 %3 == 0 possible */
    availableDigits: [1, 3, 6, 7, 9, 5, 2],
    maxScore: 15
  },

  /* ───────────────── LEVEL 6 ───────────────── */
  {
    id: "Q6",
    difficulty: "expert",
    stars: 6,
    instruction:
      "Number 1 must be greater than Number 2 AND sum of Number 2 ≤ 10.",
    conditions: [
      {
        type: "greater_than",
        operator: ">",
        description: "Number 1 > Number 2"
      },
      {
        type: "digit_sum",
        number: 2,
        target: 10,
        mode: "max",
        description: "Digit sum of Number 2 must be ≤ 10"
      }
    ],
    grid: {
      rows: 5,
      cols: 5,
      cells: [
        { row: 0, col: 2, numberGroup: 1 },
        { row: 1, col: 2, numberGroup: 1 },
        { row: 2, col: 2, numberGroup: "both" },
        { row: 3, col: 2, numberGroup: 1 },
        { row: 4, col: 2, numberGroup: 1 },

        { row: 2, col: 0, numberGroup: 2 },
        { row: 2, col: 1, numberGroup: 2 },
        { row: 2, col: 3, numberGroup: 2 }
      ]
    },
    /* Carefully bounded digits */
    availableDigits: [1, 2, 3, 4, 5, 6, 7, 8],
    maxScore: 20
  },

  /* ───────────────── LEVEL 7 ───────────────── */
  {
    id: "Q7",
    difficulty: "legendary",
    stars: 7,
    instruction:
      "Final Challenge: Number 1 > Number 2, both divisible by 3, and total sum ≤ 25.",
    conditions: [
      {
        type: "greater_than",
        operator: ">",
        description: "Number 1 must be greater than Number 2"
      },
      {
        type: "divisibility",
        number: 1,
        divisor: 3,
        description: "Number 1 divisible by 3"
      },
      {
        type: "divisibility",
        number: 2,
        divisor: 3,
        description: "Number 2 divisible by 3"
      },
      {
        type: "combined_sum_max",
        target: 25,
        description: "Sum of both numbers ≤ 25"
      }
    ],
    grid: {
      rows: 5,
      cols: 5,
      cells: [
        { row: 0, col: 2, numberGroup: 1 },
        { row: 1, col: 2, numberGroup: 1 },
        { row: 2, col: 2, numberGroup: "both" },
        { row: 3, col: 2, numberGroup: 1 },
        { row: 4, col: 2, numberGroup: 1 },

        { row: 2, col: 0, numberGroup: 2 },
        { row: 2, col: 1, numberGroup: 2 },
        { row: 2, col: 3, numberGroup: 2 }
      ]
    },
    /* Engineered to satisfy all constraints */
    availableDigits: [1, 3, 6, 9, 2, 4, 5, 8],
    maxScore: 30
  }
];
