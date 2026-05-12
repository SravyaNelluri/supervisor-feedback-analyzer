# Supervisor Feedback Analyzer — Trinethra Module

A local AI-assisted web app for DeepThought's Supervisor Feedback Analyzer assignment.

The app takes a supervisor transcript, sends it to a local Ollama model, and returns a structured draft analysis for a psychology intern to review.

## Features

- Paste a supervisor transcript
- Run analysis using local Ollama
- Display:
  - Extracted Evidence
  - Rubric Score
  - KPI Mapping
  - Gap Analysis
  - Suggested Follow-up Questions
- Shows confidence and human-review warning
- Includes sample transcripts for testing

## Tech Stack

- Frontend: React + Vite
- Backend: Node.js + Express
- Local LLM: Ollama `llama3.2`
- No database
- No cloud APIs

## Why I chose llama3.2

I used `llama3.2` because it is small enough to run on most laptops with around 8 GB RAM, while still being good enough for structured reasoning tasks like evidence extraction, rubric scoring, and gap detection.

If your laptop is slow, you can use `phi3` instead by changing `OLLAMA_MODEL=phi3` in `backend/.env`.

## Architecture Overview

```text
User Browser
   ↓
React Frontend
   ↓ POST /api/analyze
Node.js Express Backend
   ↓ prompt + transcript + rubric
Ollama Local API
   ↓ JSON-style response
Backend Parser
   ↓ structured analysis
Frontend Output Cards
```

The frontend is designed for a non-technical psychology intern. It avoids showing raw JSON and separates the output into clear review sections.

## Design Challenges Tackled

### 1. Structured Output Reliability

LLMs may return messy text instead of valid JSON. To handle this:
- The prompt strongly asks for JSON only.
- Backend tries to parse JSON directly.
- If parsing fails, it extracts the JSON block from the response.
- If parsing still fails, the frontend shows a clear error.

### 2. Showing Uncertainty

The app displays the AI output as a draft, not as a final decision. The prompt asks for confidence level and evidence-based justification. The UI includes a reminder that the intern must review the result.

### 3. Gap Detection

The prompt checks four assessment dimensions:
- Driving Execution
- Systems Building
- KPI Impact
- Change Management

If evidence is missing, the model must say it is missing instead of guessing.

## What I would improve with more time

- Add side-by-side transcript and evidence highlighting.
- Add editable fields so the psychology intern can accept/reject each AI suggestion.
- Add export to PDF.
- Add retry mechanism when JSON parsing fails.
- Add comparison mode for testing all three sample transcripts quickly.

## Setup Instructions

### 1. Install Ollama

Download and install Ollama from:

https://ollama.com

Then run:

```bash
ollama pull llama3.2
```

Test it:

```bash
ollama run llama3.2 "Hello"
```

### 2. Start Backend

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

For Mac/Linux:

```bash
cp .env.example .env
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 3. Start Frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## How to Test

1. Open frontend in browser.
2. Select a sample transcript.
3. Click "Run Analysis".
4. Review the output sections.

Expected rough scores:
- Karthik: around 6
- Meena: around 7
- Anil: around 5 or 6

## Important Note

This tool does not replace human judgment. It only creates a draft analysis. A psychology intern should review, edit, and finalize every output.
