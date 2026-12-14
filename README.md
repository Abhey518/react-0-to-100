# React 0 → 100

A daily, hands-on path for learning React from the very beginning.
Each day covers one concept through a small **"fix the broken code"** exercise, followed by a review, a model solution and a README that explains everything.

---

## 📅 Progress

| Day | Concept | Exercise | Level | Status | README |
| --- | --- | --- | --- | --- | --- |
| 01 | JSX & Components | Fix the broken Profile Card | Beginner | ✅ Reviewed | [Day 01 →](src/days/day-01-jsx-components/README.md) |
| 02 | Props | Fix the broken Book Cards | Beginner | ✅ Reviewed | [Day 02 →](src/days/day-02-props/README.md) |
| 03 | Lists & Keys | — | Beginner | ⏳ Up next | — |

---

## 🔁 How each day works

1. **Question:** a small piece of broken or unfinished React code, plus a hint and a few extra tasks.
2. **Fix:** the code is fixed in that day's folder until it runs with no errors or warnings.
3. **Review:** the solution is checked, with hints first rather than ready-made answers.
4. **Write-up:** each day's README records the question, the mistakes and their fixes, the final solution, written answers with wrong-vs-correct screenshots, and the concepts covered.

The rule: **stay at Beginner level until the basics are solid.**

---

## 🗺️ Roadmap

| # | Concept | Status |
| --- | --- | --- |
| 1 | JSX & Components | ✅ |
| 2 | Props | ✅ |
| 3 | Lists & Keys | ⏳ |
| 4 | Conditional Rendering | |
| 5 | Events | |
| 6 | `useState` | |
| 7 | Forms | |
| 8 | Lifting State | |
| 9 | Composition | |
| 10 | `useEffect` | |
| 11 | Fetching Data | |
| 12 | Mini Project | |

---

## 📁 Project structure

```
react-0-to-100/
├── src/
│   ├── days/
│   │   ├── day-01-jsx-components/
│   │   │   ├── App.jsx
│   │   │   ├── ProfileCard.jsx
│   │   │   ├── README.md
│   │   │   └── screenshots/
│   │   └── day-02-props/
│   │       ├── App.jsx
│   │       ├── BookCard.jsx
│   │       ├── Badge.jsx
│   │       ├── README.md
│   │       └── screenshots/
│   ├── main.jsx        ← imports the App of the day being worked on
│   └── index.css       ← small global reset
├── index.html
├── package.json
└── vite.config.js
```

Everything lives in **one Vite + React app**. Each day has its own folder under `src/days/`, named `day-XX-concept`.

---

## ▶️ Running a day

```bash
npm install
npm run dev
```

To switch to a different day, change the import in `src/main.jsx`:

```jsx
import App from './days/day-02-props/App.jsx'
```

| Script | What it does |
| --- | --- |
| `npm run dev` | Starts the dev server with hot reload |
| `npm run build` | Builds the app for production |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with ESLint |

---

## 🛠️ Tech stack

- [React 19](https://react.dev)
- [Vite](https://vite.dev)
- ESLint
- Plain CSS (no UI libraries)
