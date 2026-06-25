# InterviewAce

A mock interview platform that runs entirely on your own machine. InterviewAce conducts a
full interview — adaptive follow-up questions, a live chat session, and a structured
five-axis evaluation at the end — using a local [Ollama](https://ollama.com) instance running
**Gemma 3**. There's no cloud API, no API key, no account, and no database: everything stays
in a single JSON file on disk.

## What it does

- **Configurable sessions** — role (Software Engineer, Frontend, Backend, Full Stack, Data
  Analyst), experience level, interview type (Technical / Behavioral / Mixed), and question
  count (5 / 10 / 15).
- **Premium "Liquid Glass" UI** — a gorgeous, state-of-the-art interface with mesh gradients,
  floating animated orbs, glassmorphism cards, and fluid animations that make the entire 
  experience feel deeply engaging.
- **A live interviewer**, "Ace," who asks one question at a time, decides whether to follow up
  based on your actual answer (capped at two follow-ups per question by the backend, not just
  by prompting), and adapts difficulty as the session goes. Features a built-in voice recording 
  toggle interface (ready for future audio integrations) alongside standard text input.
- **A structured evaluation** at the end: Technical, Communication, Problem-Solving, and
  Confidence scores (0–10), an overall score weighted by interview type, plus strengths,
  weaknesses, missed concepts, improvement suggestions, learning resources, and recommended
  topics — all generated against a written rubric, not an open-ended prompt.
- **Local history and analytics** — every completed session is saved to a local JSON file,
  searchable and deletable, with a dashboard showing your score trend over time.
- **Integrated Marketing Pages** — fully integrated, beautifully designed static pages detailing 
  features, installation guides, open source goals, and how the platform works.

## Tech stack

| Layer | Stack |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, Custom Glass CSS, Framer Motion, React Router, Recharts |
| Backend | Node.js, Express, TypeScript, Zod |
| AI | Ollama running Gemma 3, called over the local `/api/chat` endpoint |
| Storage | A single JSON file (`backend/src/data/interviews.json`) — no database |

## Prerequisites

- **Node.js 18.18 or newer** (check with `node -v`)
- **Ollama**, with the Gemma 3 model pulled

### Installing Ollama and Gemma 3

1. Download and install Ollama from [ollama.com/download](https://ollama.com/download) for
   your OS.
2. Pull the model:

   ```bash
   ollama pull gemma3
   ```

3. Make sure Ollama is running. On macOS and Windows the installer sets it up as a background
   service; on Linux (or if it's not already running) start it manually:

   ```bash
   ollama serve
   ```

4. Confirm it's reachable:

   ```bash
   curl http://localhost:11434/api/tags
   ```

   You should see `gemma3` in the returned list of models.

## Quick start

Open two terminals — one for the backend, one for the frontend.

**Terminal 1 — backend**

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

The API starts on `http://localhost:4000` and logs whether it could reach Ollama at startup.

**Terminal 2 — frontend**

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

The app starts on `http://localhost:5173`. Open that in your browser.

## Project structure

```
InterviewAce/
├── ai-prompts/                       # The interviewer's brain — loaded by the backend
│   ├── interviewer-system-prompt.md  # Persona, phase rules, hard limits, JSON contract
│   ├── technical-question-framework.md
│   ├── behavioral-question-framework.md
│   └── evaluation-rubric.md
├── backend/
│   └── src/
│       ├── config/         # env loading, path resolution
│       ├── controllers/    # request handlers
│       ├── middleware/     # error handling, async wrapper, 404
│       ├── routes/         # Express routers
│       ├── services/       # Ollama client, interview state machine, storage, analytics
│       ├── types/          # shared domain types (mirrored in frontend/src/types)
│       ├── utils/          # AppError, JSON file helpers, logger, id generation
│       ├── validators/     # Zod request schemas
│       ├── app.ts          # Express app wiring
│       └── server.ts       # entry point
└── frontend/
    └── src/
        ├── components/      # ui/, layout/, landing/, setup/, interview/, feedback/, history/, analytics/
        ├── context/         # ToastContext
        ├── hooks/           # useInterviewSession, useHistory, useAnalytics, useCountUp
        ├── lib/              # fetch wrapper, classname helper
        ├── pages/            # one component per route
        ├── services/         # typed API clients
        └── types/            # mirrors backend/src/types/interview.types.ts
```

## Environment variables

**`backend/.env`** (copy from `backend/.env.example`)

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `4000` | Port the Express API listens on |
| `CLIENT_ORIGIN` | `http://localhost:5173` | Allowed CORS origin for the frontend |
| `OLLAMA_BASE_URL` | `http://localhost:11434` | Base URL of your local Ollama instance |
| `OLLAMA_MODEL` | `gemma3` | Model name exactly as it appears in `ollama list` |
| `OLLAMA_TIMEOUT_MS` | `120000` | Per-request timeout to Ollama, in milliseconds |
| `OLLAMA_TEMPERATURE` | `0.6` | Sampling temperature for live interview turns |
| `OLLAMA_EVAL_TEMPERATURE` | `0.3` | Sampling temperature for the evaluation pass |

**`frontend/.env`** (copy from `frontend/.env.example`)

| Variable | Default | Purpose |
|---|---|---|
| `VITE_API_BASE_URL` | `http://localhost:4000/api` | Base URL the frontend calls for the backend API |

## Building for production

```bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
npm run preview   # or serve dist/ with any static file server
```

If you serve the built frontend from a different origin or port, update `CLIENT_ORIGIN` in
`backend/.env` to match.

## How the AI prompting works

The backend never builds prompt text inline — it loads the four Markdown files in
`/ai-prompts` at startup and assembles them per request:

- A live interview turn sends `interviewer-system-prompt.md` plus the relevant question
  framework (technical, behavioral, or both for Mixed interviews) as the system prompt.
- The final evaluation sends `evaluation-rubric.md` alone as the system prompt, along with the
  full transcript.

Gemma 3 is asked to respond with raw JSON matching a fixed shape for both calls; the backend
strips stray markdown fences, retries once on a parse failure, and applies hard safety-net
limits (max two follow-ups per question, never closing before all configured questions are
asked) regardless of what the model proposes. If you want to change the interviewer's
behavior, edit the Markdown files directly — no code changes required.

## API reference

All routes are mounted under `/api`.

| Method | Path | Description |
|---|---|---|
| `GET` | `/health` | Backend status plus Ollama reachability and model availability |
| `POST` | `/interview` | Start a session — body: `{ role, experience, interviewType, questionCount }` |
| `GET` | `/interview/:sessionId` | Current in-memory state of an active session |
| `POST` | `/interview/:sessionId/answer` | Submit an answer — body: `{ answer }` |
| `POST` | `/interview/:sessionId/complete` | Generate the final evaluation and persist the record |
| `GET` | `/history` | List saved records, optionally filtered with `?q=` |
| `GET` | `/history/:id` | A single saved record |
| `DELETE` | `/history/:id` | Delete a saved record |
| `GET` | `/analytics` | Aggregate stats across all saved records |

## Troubleshooting

**"Could not reach Ollama" when starting an interview**
Confirm Ollama is running (`ollama serve`) and reachable at the URL in `OLLAMA_BASE_URL`. Test
directly with `curl http://localhost:11434/api/tags`.

**Health check says the model isn't found**
Run `ollama pull gemma3` (or whatever model name you set in `OLLAMA_MODEL`), then check
`ollama list` to confirm it's there.

**Frontend can't reach the backend / CORS errors in the browser console**
Check that `VITE_API_BASE_URL` in `frontend/.env` points at the backend's actual address, and
that `CLIENT_ORIGIN` in `backend/.env` matches the frontend's actual origin.

**Responses are slow or time out**
Gemma 3 running locally on CPU can be slow, especially for longer evaluations. Increase
`OLLAMA_TIMEOUT_MS` in `backend/.env` if requests are timing out before the model finishes.

**An in-progress interview disappeared after a backend restart**
This is expected — only completed interviews are persisted to disk. Active sessions live in
memory by design, since there's no database in this project.
