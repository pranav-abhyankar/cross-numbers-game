# 🧩 Cross Numbers Game

An interactive, level-based **cross-number puzzle game** built with **React**.  
Players drag digits into a crossword-style grid to form two numbers while satisfying progressively complex mathematical constraints.

---

## 🚀 Live Demo

🔗 **Live Project:** https://cross-numbers-game.vercel.app/


---

## 📦 Tech Stack

- **Frontend:** React (Vite)
- **Styling:** CSS (custom, no UI libraries)
- **State Management:** Custom React hooks
- **Validation Engine:** Rule-based condition validator
- **Build Tool:** Vite
- **Language:** JavaScript (ES6+)

---

## 🛠️ How to Run Locally

### 1️⃣ Clone the repository
```bash
git clone https://github.com/pranav-abhyankar/cross-numbers-game.git
cd cross-numbers-game
```

### 2️⃣ Install dependencies
```bash
npm install
```

### 3️⃣ Start the development server
```bash
npm run dev
```

### 4️⃣ Open in browser
```text
http://localhost:5173
```

---

## 🧠 Game Concept

- The grid forms a **cross**
- **Number 1** is formed vertically
- **Number 2** is formed horizontally
- Digits are dragged from a pool and placed into grid cells
- Each level introduces **constraints** that must be satisfied

---

## 🧩 Puzzle Schema / Level Format

Levels are defined in:

```
src/data/levels.js
```

### Example Level Structure

```js
{
  id: "Q4",
  difficulty: "medium",
  stars: 4,
  instruction: "Number 1 must have a digit sum of 15.",
  conditions: [
    {
      type: "digit_sum",
      number: 1,
      target: 15,
      description: "Sum of digits of Number 1 must be 15"
    }
  ],
  grid: {
    rows: 5,
    cols: 5,
    cells: [
      { row: 0, col: 2, type: "input", numberGroup: 1 },
      { row: 1, col: 2, type: "input", numberGroup: 1 },
      { row: 2, col: 2, type: "input", numberGroup: "both" },
      { row: 2, col: 1, type: "input", numberGroup: 2 },
      { row: 2, col: 3, type: "input", numberGroup: 2 }
    ]
  },
  availableDigits: [1, 2, 3, 4, 5, 6, 7, 8],
  maxScore: 12
}
```

---

## 🔐 Supported Condition Types

The validation engine supports:

- `no_repeat_within_number`
- `digit_sum`
- `divisibility`
- `even_odd`
- `greater_than`
- `difference_greater_than`
- `total_sum_max`
- `prime`

Conditions can apply to:
- Number 1
- Number 2
- Both numbers together

---

## ⚙️ Technical Decisions

### ✅ Why Drag & Drop (HTML5)?
- Lightweight
- No external dependencies
- Good browser support
- Easy digit-locking when used

### ✅ Why Custom Validator?
- Puzzle rules are **domain-specific**
- Easy to extend with new math constraints
- Clear separation between UI and logic

### ✅ Why Level-Driven Architecture?
- Levels are **pure data**
- New puzzles require **no code changes**
- Easy to scale difficulty

### ✅ Why No UI Library?
- Full control over spacing & alignment
- Avoids unnecessary bundle size
- Pixel-perfect grid layout

---

## 🏆 Game Completion Flow

- Stars are awarded per level
- Total stars accumulate globally
- After final level:
  - Full-screen **Congratulations overlay**
  - Displays total stars earned
  - Restart option resets the game state

---

## ⚠️ Known Limitations

- No keyboard navigation (mouse / touch only)
- Drag-and-drop may feel different on mobile browsers
- No persistence (progress resets on refresh)
- Grid size is fixed per level (not dynamic resizing yet)
- No accessibility labels (ARIA) implemented yet

---

## 🔮 Future Improvements

- Save progress to localStorage
- Add keyboard-based digit placement
- Add hint system
- Timer-based challenge mode
- Level editor UI
- Accessibility enhancements

---

## 📄 License

MIT License  
Feel free to use, modify, and build upon this project.

---

## 🙌 Acknowledgements

Built as a **logic-first math puzzle system** with a strong focus on:
- Correct constraints
- Clean UI 
- Progressive difficulty

Enjoy solving! 🧠✨
