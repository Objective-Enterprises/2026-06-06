# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**ThreadHive** is a Reddit-like discussion platform — a full-stack monorepo with a Node.js/Express backend and a React/Vite frontend.

## Commands

### Backend (`threadhive-backend/`)
```
npm run dev        # nodemon dev server
npm start          # production server
npm test           # Vitest integration tests
npm run populate   # seed database with test data
npm run format     # Prettier
```

### Frontend (`threadhive-frontend/`)
```
npm run dev           # Vite dev server (port 5173)
npm run build         # production build
npm run lint          # ESLint
npm test              # Vitest unit/component tests
npm run test:ui       # Vitest UI dashboard
npm run test:coverage # coverage report
```

## Environment Setup

Copy `threadhive-backend/.env.example` to `threadhive-backend/.env` and fill in:
- `MONGODB_URI` — MongoDB connection string (default: `mongodb://localhost:27017/w04Express`)
- `PORT` — backend port (default: `5000`)
- `JWT_SECRET` — secret for JWT signing
- `JWT_EXPIRATION` — token TTL (default: `7d`)
- `GEMINI_API_KEY` — for AI features (thread summary, text rephrasing)

## Architecture

### Backend

Entry: `main.js` → connects DB (`db.js`) → starts server (`server.js`) → mounts Express app (`src/app.js`).

Layered structure: **Routes → Controllers → Services → Mongoose Models**

- `src/routes/` — 5 route files: auth, threads, subreddits, comments, votes
- `src/controllers/` — request/response handling, delegates to services
- `src/services/` — business logic (auth, thread, comment, subreddit, vote)
- `src/models/` — Mongoose schemas: User, Thread, Subreddit, Comment
- `src/middleware/authHandler.js` — validates JWT `Bearer` token, injects `userId` into request
- `src/middleware/errorHandler.js` — centralized error response formatter
- `src/utils/createAppError.js` — custom error class used throughout

All protected routes require `authHandler` middleware. Tokens are issued on login with the configured expiration.

### Frontend

Entry: `src/main.jsx` → Redux Provider → `src/App.jsx` (router).

**Routes** (all private except `/login` and `/register`):
- `/home` — thread list with filter/sort
- `/thread/:threadId` — single thread + comments
- `/profile` — user profile

**Redux slices** (`src/store/store.js`): `auth`, `threads`, `currentThread`, `comments`, `subreddits`, `theme`

**API calls** go through `src/api/axiosInstance.js` — axios instance with `baseURL: "http://localhost:5000/api"`. Services add the `Authorization: Bearer <token>` header manually. Auth token and user data are persisted to `localStorage`.

**Styling**: Bootstrap 5 + Bootstrap Icons; dark mode via `data-theme="dark"` on the root element (`theme` slice).

### Planned AI Features

`resources/prompts.md` documents two in-progress Gemini API features:
1. **Thread summary** — "Summarize" button on ThreadPage calls backend, displays one-paragraph summary below thread content
2. **Rephrase with AI** — button in CreateThreadForm and CommentForm fields; shows Accept/Reject options, does not auto-replace text

Both require backend routes that call the Gemini API using `GEMINI_API_KEY`.

## Testing

- **Backend**: integration tests in `tests/integration/` covering auth, comments, subreddits, threads, votes — run against a real database (not mocked)
- **Frontend**: unit/component tests in `tests/` using Vitest + React Testing Library + MSW for API mocks; setup in `tests/setup.js`
