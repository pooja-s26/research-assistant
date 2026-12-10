# AI Research Paper Assistant

A full-stack web application for searching academic papers, generating AI summaries, comparing methodologies, and producing research reports.

---

## Features

| Feature | Description |
|---|---|
| **Paper Search** | Search millions of papers via Semantic Scholar. Filter by year, field of study, and result count. |
| **AI Summarization** | Generate structured summaries covering methodology, findings, limitations, and impact. Extracts keywords automatically. |
| **Methodology Comparison** | Select 2–8 papers and get a side-by-side AI analysis — overview table, strengths/weaknesses, consensus/conflicts, and research gaps. |
| **Report Generation** | Generate a full Markdown report (literature review, state-of-the-art, gap analysis, or executive summary) with IEEE-style references. Export as `.md` or `.json`. |

---

## Tech Stack

**Frontend**
- React 18 + React Router v6
- Vite 5
- Tailwind CSS 3 (Catppuccin Mocha theme)
- Lucide React icons
- React Hot Toast

**Backend**
- Node.js + Express
- OpenAI API (`gpt-4o-mini` by default)
- Semantic Scholar Graph API (free, no key required for basic use)
- Express Rate Limiter

---

## Project Structure

```
research-assistant/
├── backend/
│   ├── src/
│   │   ├── server.js              # Express app, middleware, routes
│   │   ├── routes/
│   │   │   ├── search.js          # GET /api/search
│   │   │   ├── summarize.js       # POST /api/summarize
│   │   │   ├── compare.js         # POST /api/compare
│   │   │   └── report.js          # POST /api/report
│   │   └── services/
│   │       ├── semanticScholar.js # Semantic Scholar API client
│   │       └── openai.js          # OpenAI prompts & completions
│   ├── .env.example
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── main.jsx               # Entry point
│   │   ├── App.jsx                # Router setup
│   │   ├── index.css              # Tailwind + global styles
│   │   ├── context/
│   │   │   └── PaperSelectionContext.jsx  # Global paper selection state
│   │   ├── lib/
│   │   │   ├── api.js             # Axios API client
│   │   │   └── hooks.js           # useAsync, useDebounce
│   │   ├── pages/
│   │   │   ├── SearchPage.jsx
│   │   │   ├── PaperDetailPage.jsx
│   │   │   ├── ComparePage.jsx
│   │   │   └── ReportPage.jsx
│   │   └── components/
│   │       ├── Layout/            # Navbar, SelectionBar, Layout
│   │       ├── UI/                # Spinner, ErrorMessage, Badge, MarkdownRenderer
│   │       ├── Search/            # SearchBar, SearchFilters, PaperCard, SearchResults, Pagination
│   │       ├── Paper/             # PaperMeta, AbstractPanel, SummaryPanel, SelectionActions
│   │       ├── Compare/           # PaperSelectionGrid, CompareStats, ComparisonResult
│   │       └── Report/            # ReportConfig, ReportPaperList, ReportViewer
│   ├── .env.example
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
├── package.json                   # Workspace root with concurrently
├── .gitignore
└── README.md
```

---

## Quick Start

### 1. Clone and install

```bash
git clone <your-repo-url>
cd research-assistant
npm install
cd backend && npm install
cd ../frontend && npm install
```

### 2. Configure environment

```bash
# Backend
cp backend/.env.example backend/.env
```

Open `backend/.env` and set your OpenAI API key:

```env
OPENAI_API_KEY=sk-your-key-here
```

```bash
# Frontend (optional — defaults to http://localhost:5000)
cp frontend/.env.example frontend/.env
```

### 3. Run in development

Open **two terminals**:

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# → API running at http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
# → App running at http://localhost:5173
```

Or use the workspace shortcut from the root (requires `concurrently`):
```bash
npm run dev
```

---

## API Reference

### `GET /api/search`

Search papers via Semantic Scholar.

| Parameter | Type | Required | Description |
|---|---|---|---|
| `q` | string | ✓ | Search query |
| `limit` | number | — | Results per page (1–25, default 10) |
| `offset` | number | — | Pagination offset (default 0) |
| `yearFrom` | number | — | Filter: earliest year |
| `yearTo` | number | — | Filter: latest year |
| `fields` | string | — | Comma-separated fields of study |

**Response:**
```json
{
  "total": 1234,
  "papers": [
    {
      "id": "...",
      "title": "...",
      "abstract": "...",
      "year": 2023,
      "authors": [{ "id": "...", "name": "..." }],
      "citationCount": 42,
      "fieldsOfStudy": ["Computer Science"],
      "tldr": "...",
      "pdfUrl": "...",
      "doi": "..."
    }
  ]
}
```

---

### `POST /api/summarize`

Generate an AI summary of a paper.

```json
{
  "paper": { "title": "...", "abstract": "...", "year": 2023, "authors": [] }
}
```

**Response:**
```json
{
  "paperId": "...",
  "title": "...",
  "summary": "## Overview\n...",
  "keywords": ["transformers", "attention", "NLP"]
}
```

---

### `POST /api/compare`

Compare methodologies across 2–8 papers.

```json
{
  "papers": [ { "title": "...", "abstract": "..." }, ... ]
}
```

**Response:**
```json
{
  "paperCount": 3,
  "papers": [{ "id": "...", "title": "...", "year": 2022 }],
  "comparison": "## Overview Table\n| Title | Approach | ... |"
}
```

---

### `POST /api/report`

Generate a full research report.

```json
{
  "papers": [...],
  "reportType": "literature-review",
  "topic": "Advances in LLMs",
  "audience": "researchers"
}
```

| `reportType` | Description |
|---|---|
| `literature-review` | Full survey with background, methodology, discussion |
| `state-of-the-art` | Current best approaches and benchmarks |
| `research-gap` | Open problems and future directions |
| `executive` | Non-technical stakeholder summary |

**Response:**
```json
{
  "reportType": "literature-review",
  "topic": "Advances in LLMs",
  "audience": "researchers",
  "paperCount": 5,
  "report": "# Advances in LLMs\n\n## Abstract\n...",
  "references": [{ "index": 1, "authors": "...", "year": 2023, "title": "...", "doi": "..." }],
  "generatedAt": "2024-01-15T10:30:00.000Z"
}
```

---

## Environment Variables

### Backend (`backend/.env`)

| Variable | Required | Description |
|---|---|---|
| `OPENAI_API_KEY` | ✓ | Your OpenAI API key |
| `SEMANTIC_SCHOLAR_API_KEY` | — | Optional. Increases rate limits from 1 req/s to 10 req/s. Free at [semanticscholar.org/product/api](https://www.semanticscholar.org/product/api) |
| `PORT` | — | Server port (default: 5000) |
| `FRONTEND_URL` | — | Frontend origin for CORS (default: `http://localhost:5173`) |

### Frontend (`frontend/.env`)

| Variable | Required | Description |
|---|---|---|
| `VITE_API_URL` | — | Backend base URL (default: `http://localhost:5000`) |

---

## Obtaining API Keys

### OpenAI API Key (required for AI features)
1. Go to [platform.openai.com](https://platform.openai.com)
2. Sign up / log in → API Keys → **Create new secret key**
3. Copy the key into `backend/.env` as `OPENAI_API_KEY`

> The app uses `gpt-4o-mini` by default — affordable and fast. Change `DEFAULT_MODEL` in `backend/src/services/openai.js` to use a different model.

### Semantic Scholar API Key (optional)
1. Visit [semanticscholar.org/product/api](https://www.semanticscholar.org/product/api)
2. Request a free API key
3. Set it as `SEMANTIC_SCHOLAR_API_KEY` in `backend/.env`

> Without a key the app still works — the public API allows 1 request/second which is sufficient for normal use.

---

## Production Build

```bash
cd frontend
npm run build
# Output in frontend/dist/ — serve with nginx, Vercel, Netlify, etc.
```

For the backend, deploy `backend/` as a Node.js service (Railway, Render, Fly.io, etc.) and set the environment variables on the platform.

---

## Customization

**Change the AI model** — edit `DEFAULT_MODEL` in `backend/src/services/openai.js`:
```js
const DEFAULT_MODEL = 'gpt-4o'; // upgrade for higher quality
```

**Change the color theme** — edit `tailwind.config.js`. The app uses the [Catppuccin Mocha](https://github.com/catppuccin/catppuccin) palette. Swap in any color values.

**Increase max paper selection** — change `MAX_SELECTION` in `frontend/src/context/PaperSelectionContext.jsx`.
