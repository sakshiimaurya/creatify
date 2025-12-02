# Creatify – AI Ad Creative Generator

Creatify is a modern AI-powered tool that generates high-quality marketing ad creatives for social media platforms.

- Frontend: React + Vite + Tailwind CSS
- Backend: Node + Express
- AI: OpenAI Chat Completions API

## Quick Start

### 1) Prerequisites
- Node.js 18+

### 2) Environment
- Copy `.env.example` to `.env` at the repository root and set your `OPENAI_API_KEY`.

```
cp .env.example .env
# then edit .env
```

### 3) Install dependencies
```
# in root repo
npm --prefix server install
npm --prefix client install
```

### 4) Run development
- Start backend (port 5000):
```
npm --prefix server run dev
```
- Start frontend (port 5173):
```
npm --prefix client run dev
```

The frontend is configured with a dev proxy to `/api` -> `http://localhost:5000`.

## File Structure
```
/client
  /src
    App.jsx
    main.jsx
    index.css
    components/
      CreatifyForm.jsx
      ResultsPanel.jsx
  index.html
  vite.config.js
  tailwind.config.js
  postcss.config.js

/server
  index.js
  routes/
    generateAds.js
  package.json

.env (not committed)
```

## Branding
- App name: Creatify
- Tagline: Where creativity meets intelligence.
- Colors: Primary accent `#a65a5c`, Background `#F9FAFB`, Text `#111827`

## Production
For production, build the frontend and deploy the server separately or serve the built static files behind the Express server with proper configuration.
