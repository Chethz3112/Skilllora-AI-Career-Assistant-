# Skillora AI — AI-Powered Career Assistant Platform

Skillora AI is a modern, futuristic, full-stack AI career assistant platform designed specifically for engineering graduates and placement candidates. Transforming the original concept into a professional, modular SaaS architecture, Skillora AI combines automated resume auditing, NLP-based ATS grading, speech-integrated interview practices, and live job vacancy matching.

---

## 🚀 Core Features

1. **Complete UI Redesign**: Fully responsive glassmorphic dark-theme dashboard powered by React + Tailwind CSS with custom data visualization charts (Recharts).
2. **Multi-Agent AI Architecture**: 7 modular Python-based AI agents managing career operations.
3. **Voice-Based Mock Interview**: Interactive verbal questions using native Speech Synthesis (TTS) and real-time Speech Recognition (STT).
4. **Enhanced ATS Scoring**: Granular NLP score breakdown checking grammar, keyword densities, formatting, and action verbs.
5. **Real-time Job Recommendations**: Active junior engineer placement search mapping extracted resume skills to real Indian vacancies via Adzuna's API.
6. **AI Career Roadmap**: 3-month month-by-month skill roadmap compiler suggesting portfolio projects and certifications.
7. **GitHub Profile Analyzer**: Automated public repository scanning, tallies programming languages, and delivers custom profile recommendations.
8. **Secure Authentication & DB**: Custom Firebase client credentials syncing with a backend performance reports tracking database.

---

## 🛠️ Technology Stack

- **Frontend**: React (Vite), Tailwind CSS, Recharts, Lucide Icons, JsPDF, Firebase SDK
- **Backend**: FastAPI (Python), Uvicorn, Pydantic Settings, Google Generative AI (Gemini), Httpx
- **Auth & Database**: Firebase Auth, Local file-based JSON report tracking

---

## 📂 Production Folder Structure

```
skillora-ai/
├── frontend/                     # React + Vite Frontend
│   ├── src/
│   │   ├── components/           # Reusable UI widgets
│   │   ├── context/              # Auth context (Firebase & mock sandbox)
│   │   ├── pages/                # Dashboards, Resume, Roadmaps, Interviews
│   │   └── services/             # API connectors
│   └── package.json
│
├── backend/                      # FastAPI Python Backend
│   ├── app/
│   │   ├── api/endpoints/        # Routers for each AI Agent
│   │   ├── core/                 # Env and log configs
│   │   ├── services/             # 7 Modular AI Agents
│   │   └── main.py               # API main entry
│   └── requirements.txt
```

---

## 💻 Local Setup & Development

### 1. Backend Configuration
Ensure Python 3.10+ is installed on your system.

```bash
# Navigate to backend
cd backend

# Install python dependencies
pip install -r requirements.txt

# Rename .env.example to .env and configure keys
cp .env.example .env

# Run FastAPI server (defaults to http://127.0.0.1:8000)
python run.py
```

### 2. Frontend Configuration
Ensure Node.js 18+ is installed on your system.

```bash
# Navigate to frontend
cd frontend

# Install node dependencies
npm install

# Launch React Dev Server
npm run dev
```

---

## 🌐 API Configuration Guide

To enable live AI features and active job listings, configure your keys in `backend/.env`:

1. **Gemini API Key**: Retrieve a free key from [Google AI Studio](https://aistudio.google.com/) and paste it under `GEMINI_API_KEY`.
2. **Adzuna API Credentials**: Register a free developer developer app at [Adzuna portal](https://developer.adzuna.com/) and populate `ADZUNA_APP_ID` and `ADZUNA_APP_KEY`.

> [!NOTE]
> If these environment keys are not configured, Skillora AI's robust base services will activate highly realistic, high-fidelity mock engines so that developers can test and preview the application instantly without any setup hurdles!

---

## ☁️ Deployment Ready

### Frontend (Vercel)
The React frontend is configured for instantaneous deployment onto Vercel. Create a `vercel.json` and deploy:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
}
```

### Backend (Render / Railway)
The FastAPI backend runs on Render or Railway using the starting command:
```bash
uvicorn app.main:app --host 0.0.0.0 --port $PORT
```

---

*Developed with ❤️ for placement candidates.*
