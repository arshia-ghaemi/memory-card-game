# 🎮 Memory Card Game

A fast, clean memory card game built with **React**, with three difficulty levels, a countdown timer and a win/lose flow. The game logic lives in a custom hook and is fully separated from the UI.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Play%20Now-2ea44f?style=for-the-badge&logo=netlify&logoColor=white)](https://memorycardgameedu.netlify.app)

![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![Netlify](https://img.shields.io/badge/Deployed%20on-Netlify-00C7B7?style=flat&logo=netlify&logoColor=white)

## 🌐 Live Demo

**👉 [memorycardgameedu.netlify.app](https://memorycardgameedu.netlify.app)**

<!-- Add a screenshot or GIF here:
![Gameplay](./screenshots/gameplay.png)
-->

## ✨ Features

- 🎚️ **Three difficulty levels** – choose Easy, Medium or Hard before you start
- ⏱️ **Countdown timer** – starts on your first flip, turns red in the last 10 seconds
- 🏆 **Win / Lose detection** – a result screen appears when you find every pair or time runs out
- 🎴 **Randomized deck** – pairs are generated automatically and shuffled with Fisher-Yates
- 🧠 **Match detection** with a short delay so you can memorize mismatched cards
- 📈 **Score and move counter**
- 🔒 **Click lock** while two cards are being compared
- ♻️ **Restart** the same level or go back and **change difficulty** at any time

## 🎚️ Difficulty Levels

| Level  | Cards | Grid | Time  |
| ------ | ----- | ---- | ----- |
| Easy   | 12    | 4×3  | 60 s  |
| Medium | 16    | 4×4  | 90 s  |
| Hard   | 24    | 6×4  | 120 s |

All values are configured in one place: `src/data/data.js`.

## 🧩 How It Works

The game is a small state machine controlled by a single `status` value:

```
menu ──select level──▶ playing ──all pairs found──▶ won
                          │
                          └────time runs out─────▶ lost
```

1. The player picks a difficulty and the deck is built from a pool of unique emojis.
2. Clicking a card flips it and stores its `id`.
3. When two cards are flipped, clicks are locked and the values are compared.
4. A match marks both cards as matched, a mismatch flips them back after 800 ms.
5. The game ends when all pairs are found (win) or the timer reaches zero (lose).

## 🗂️ Project Structure

```
src/
├── App.jsx                      # Connects the hook to the components
├── index.css                    # Base styles
├── game-extras.css              # Difficulty screen, timer and modal styles
├── data/
│   └── data.js                  # Emoji pool and difficulty configs
├── hooks/
│   └── useGameLogic.js          # All game state and logic
└── components/
    ├── Card.jsx                 # Card grid
    ├── GameHeader.jsx           # Level, score, moves, timer and actions
    ├── DifficultySelector.jsx   # Start screen
    └── GameOverModal.jsx        # Win / lose result screen
```

The UI components only receive data and callbacks. Everything else lives in `useGameLogic`, which makes the logic easy to read, change and test.

## 🛠️ Technologies

- React
- JavaScript (ES6+)
- CSS

## 📚 What I Practiced

- Custom Hooks
- `useState`, `useEffect` and `useRef`
- Separating logic from UI
- Timers and cleanup in effects
- Avoiding stale state and race conditions
- Array manipulation and the Fisher-Yates shuffle
- Component communication with props
- Conditional rendering

## 🚀 Getting Started

Clone the repository:

```bash
git clone https://github.com/arshia-ghaemi/memory-card-game.git
cd memory-card-game
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## 🔮 Future Improvements

- [ ] Best score per difficulty using Local Storage
- [ ] Sound effects
- [ ] Keyboard support and better accessibility
- [ ] Unit tests for the game logic
- [ ] Extract the timer into a reusable `useTimer` hook
- [ ] Responsive UI improvements
- [ ] Multiple card themes

## 👤 Author

**Amirarshia Ghaemi**

- GitHub: [@arshia-ghaemi](https://github.com/arshia-ghaemi)

## 📄 License

This project was created for learning and practice purposes.
