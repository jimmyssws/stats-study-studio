# Statistics Study Studio (MSGSÜ Coursework Console)

A full-stack **React + Vite + Tailwind CSS + KaTeX + Node.js/Express** study console built to organize senior-year Statistics coursework (**Multivariate Analysis / MANOVA / PCA**, **Sampling Theory**, **Nonparametric Statistics**, and **Probability**), complete with formula sheets, flashcard spaced-repetition arena, Pomodoro timer, Markdown note processor, and exam simulator.

---

## Architecture

- **Frontend (`client/`):** React 18, Vite, Tailwind CSS, Lucide icons, and **KaTeX** mathematical typography (`RichMathText.jsx`) supporting matrix notation, MANOVA test statistics, and sampling variance formulas.
- **Backend (`server/`):** Express REST API serving syllabus metadata (`courses.json`), Markdown study-note indexing from `VAULT_PATH` (defaults safely to `server/sample_vault/`), study streak analytics, and optional LLM-assisted note structuring (`NVIDIA_API_KEY` read strictly from environment variables).

---

## Quickstart

```bash
# 1. Install backend and frontend dependencies
npm install
npm --prefix client install

# 2. Configure optional environment variables
cp .env.example .env

# 3. Run backend + React dev server concurrently
npm run dev
```

Or build the frontend bundle and serve everything via Express:

```bash
npm run build
npm start
```

---

## Tech Stack

- **Frontend:** React 18, Vite, Tailwind CSS, KaTeX
- **Backend:** Node.js, Express
- **Topics Covered:** Multivariate Statistics (IST401), Sampling Theory (IST301), Nonparametric Methods, Statistical Inference
