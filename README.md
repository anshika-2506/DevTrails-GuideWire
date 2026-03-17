# PulseCover

PulseCover is a full-stack AI-powered parametric insurance platform for delivery workers. It includes a polished React + Tailwind frontend, a FastAPI backend, MongoDB-ready persistence, ML-based premium prediction, auto-triggered claim simulation, fraud checks, and dashboards for both users and admins.

## Folder Structure

```text
DevTrails-GuideWire/
|-- backend/
|   |-- app/
|   |   |-- api/
|   |   |-- core/
|   |   |-- db/
|   |   |-- schemas/
|   |   |-- services/
|   |   `-- main.py
|   |-- .env.example
|   `-- requirements.txt
|-- frontend/
|   |-- public/
|   |-- src/
|   |   |-- api/
|   |   |-- components/
|   |   |-- layouts/
|   |   |-- pages/
|   |   |-- styles/
|   |   `-- utils/
|   |-- index.html
|   |-- package.json
|   |-- tailwind.config.js
|   `-- vite.config.ts
`-- README.md
```

## Features

- Weekly subscription-based income protection with dynamic premium calculation
- AI/ML pricing engine using Random Forest and Logistic Regression
- Parametric claim trigger simulation based on weather/disruption conditions
- Fraud checks with location drift and trigger-strength validation
- Worker dashboard with risk meter, charts, live weather, and notifications
- Admin dashboard with portfolio analytics, fraud queue, and exposure charts
- Fully responsive glassmorphism-inspired UI with gradients and motion

## Backend Setup

1. Open a terminal in `backend`.
2. Create a virtual environment with `python -m venv .venv`.
3. Activate it with `.venv\Scripts\activate`.
4. Install dependencies with `pip install -r requirements.txt`.
5. Copy `.env.example` to `.env`.
6. Start the API with `uvicorn app.main:app --reload`.

The API runs at `http://127.0.0.1:8000` and seeds demo data automatically. If MongoDB is unavailable, it falls back to an in-memory seeded store so the demo still runs.

## Frontend Setup

1. Open a second terminal in `frontend`.
2. Install dependencies with `npm install`.
3. Start the Vite app with `npm run dev`.

The frontend runs at `http://localhost:5173` and targets `http://127.0.0.1:8000/api/v1` by default.

## Demo Credentials

- Worker: `rohit@pulsecover.ai` / `demo1234`
- Admin: `admin@pulsecover.ai` / `admin1234`

## Key API Endpoints

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/dashboard/{user_id}`
- `POST /api/v1/insurance/quote`
- `POST /api/v1/insurance/subscribe`
- `GET /api/v1/claims/{user_id}`
- `POST /api/v1/claims/trigger`
- `GET /api/v1/admin/overview`

## Notes

- `USE_MOCK_EXTERNALS=true` keeps weather risk deterministic for demos and hackathons.
- You can swap to a real provider later by extending `backend/app/services/weather.py`.
- The current auth flow returns a token, while the demo frontend keeps navigation lightweight for easier onboarding.
