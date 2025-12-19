# 🧩 Cross Numbers Game

An interactive **Cross Number Puzzle Game** built using **React + Vite**, featuring drag-and-drop gameplay, progressive logical constraints, and a reward-based star system.

This project emphasizes **problem-solving**, **logical correctness**, and **clean UI/UX design**.

---

## 🌐 Live Demo

👉 **Play the game here:**  
(https://cross-numbers-game.vercel.app/)

---

## 🚀 Features

### 🎯 Core Gameplay
- Drag digits into a cross-shaped grid
- Form two numbers:
  - Number 1 → Vertical
  - Number 2 → Horizontal
- Shared intersection digit handled logically

### 🧠 Intelligent Constraints
- Per-level mathematical rules:
  - Even / Odd
  - Digit sum
  - Divisibility
  - Number comparison
  - Unique digits within numbers
- Constraints increase in complexity level-by-level

### 📈 Progressive Levels
- 7 carefully designed levels
- Each level:
  - Adds more cells
  - Introduces multiple simultaneous conditions
  - Uses pre-validated digit pools to ensure solvability

### ⭐ Reward System
- Stars earned per level
- Animated star accumulation
- Total stars tracked across the game

### 🏆 Completion Flow
- Final Congratulations screen
- Displays total stars earned
- Restart option to replay the game

---

## 🛠 Tech Stack

- Frontend: React (Hooks)
- Build Tool: Vite
- Styling: CSS3 (custom animations & responsive layout)
- State Management: Custom React Hooks
- Logic Engine: Rule-based validation system
- Interaction: Native HTML Drag & Drop API

---

## 📂 Project Structure

cross-numbers-game  
│  
├── public  
│  
├── src  
│   ├── components  
│   │   ├── CrossNumberGrid.jsx  
│   │   ├── DigitSelector.jsx  
│   │   ├── LevelHeader.jsx  
│   │   ├── ConditionDisplay.jsx  
│   │   ├── IntroOverlay.jsx  
│   │   └── ValidationFeedback.jsx  
│   │  
│   ├── hooks  
│   │   ├── useGameState.js  
│   │   └── useValidation.js  
│   │  
│   ├── utils  
│   │   ├── validator.js  
│   │   └── gridHelper.js  
│   │  
│   ├── data  
│   │   ├── levels.js
|   |   └── puzzleSchema.js
│   │  
│   ├── styles  
│   │   ├── App.css  
│   │   ├── CrossNumberGrid.css  
│   │   ├── DigitSelector.css  
│   │   ├── LevelHeader.css  
│   │   ├── ConditionDisplay.css  
│   │   ├── IntroOverlay.css  
│   │   └── ValidationFeedback.css  
│   │  
│   ├── App.jsx
|   ├── App.css
│   └── main.jsx  
│  
├── index.html
├── index.css  
├── package.json  
├── vite.config.js  
└── README.md  

---

## ▶️ Run Locally

1. Install dependencies  
npm install  

2. Start development server  
npm run dev  

3. Open in browser  
http://localhost:5173  

---

## 🧪 Game Design Highlights

- Intersection-safe digit logic  
- Guaranteed solvable levels  
- Pure validation separated from UI  
- Scalable rule-based architecture  
- UX-focused drag-and-drop interaction  

---

## 🔮 Future Enhancements

- Timer-based scoring  
- Leaderboard  
- Mobile touch support  
- Hint system  
- Sound effects  

---

## 📜 License

MIT License

---

⭐ If you like this project, don’t forget to star the repository!
