## PediaAssist (MERN starter)

This repository now includes an MVP foundation for a pediatric decision-support application:

- **Frontend (Next.js + React + Tailwind):** quick medicine dose calculator and infant formula finder.
- **Backend (Express + MongoDB):** API endpoints to store and search pediatric resources (medicines, formulas, guidelines).

> ⚠️ Clinical note: This app is an educational starter and **not** a replacement for hospital protocols or clinical judgment.

## Project structure

- `app/` – frontend pages (Next.js app router)
- `server/` – Express + MongoDB API

## Run frontend

```bash
npm install
npm run dev
```

Frontend starts at `http://localhost:3000`.

## Run backend

```bash
cd server
npm install
cp .env.example .env
npm run dev
```

Backend starts at `http://localhost:5000`.

## API endpoints

- `GET /api/health` – health check
- `GET /api/resources?query=...&type=medicine|formula|guideline` – list/search resources
- `POST /api/resources` – create a new resource

Example payload:

```json
{
  "title": "Paracetamol",
  "type": "medicine",
  "tags": ["fever", "analgesic"],
  "summary": "First-line for mild pain and fever.",
  "data": {
    "doseMgPerKg": 15,
    "maxDailyDoseMg": 4000
  }
}
```

## Suggested next features

1. Authentication and role-based access (doctor, nurse, admin).
2. Drug interaction warnings.
3. Growth-chart percentile calculator (WHO standards).
4. PDF export for parent counseling instructions.
5. Audit logging for medico-legal traceability.
