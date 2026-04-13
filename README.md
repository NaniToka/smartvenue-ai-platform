# SmartVenue AI 🏟️🤖

**SmartVenue AI** is a complete end-to-end hackathon project designed to revolutionize the attendee experience at large-scale sporting venues. It uses real-time data, explainable AI recommendations, and Google Cloud technologies to optimize crowd flow, safety, and operational efficiency.

## 🚀 Vision
Attendees at stadiums shouldn't spend their day in queues. Organizers shouldn't struggle to see "the big picture." SmartVenue AI bridges this gap with an intelligent layer that guides fans and empowers operators.

## ✨ Core Features
- **📱 Attendee experience**: Mobile-first dashboard with gate recommendations, wait-time predictions, and real-time alerts.
- **🤖 AI Assistant**: Conversational helper for attendees to find the nearest washroom or the fastest gate.
- **📊 Admin Dashboard**: High-level "Pulse" summary for organizers, live congestion metrics, and alert dispatching.
- **⚡ Real-time Sync**: Built on Firestore for immediate updates across all user devices.
- **🧠 Explainable AI**: Recommendations aren't just given; they are explained (e.g., "Take Gate 3 because it has 40% lower load").

## 🛠️ Tech Stack
- **Frontend**: React, Vite, Tailwind CSS (v4), Framer Motion, Lucide Icons.
- **Backend**: Node.js, Express.
- **Database**: Firebase Firestore.
- **Auth**: Firebase Authentication.
- **AI**: Google Gemini API (with deterministic fallback).
- **Deployment**: Docker, Google Cloud Run.

## 📁 Project Structure
```
smartvenue-ai/
  frontend/     # React + Vite application
  backend/      # Express API server
  shared/       # Shared constants and logic
  docs/         # In-depth documentation
  docker-compose.yml
  README.md
```

## 🏗️ Getting Started

### Prerequisites
- Node.js (v20+)
- Docker & Docker Compose
- Firebase Project (optional for local demo)
- Google Gemini API Key (optional for local demo)

### Local Development
1. **Clone the repo**
2. **Install dependencies**
   ```bash
   npm run install:all
   ```
3. **Environment setup**
   Create a `.env` file in the root:
   ```env
   GEMINI_API_KEY=your_key_here
   FIREBASE_SERVICE_ACCOUNT={"project_id": "...", ...}
   ```
4. **Run both services**
   ```bash
   npm run dev:backend
   npm run dev:frontend
   ```
   - Frontend: `http://localhost:5173`
   - Backend: `http://localhost:5001`

### Docker Deployment
```bash
docker-compose up --build
```
The app will be available at `http://localhost:3000`.

## 📈 AI & Mock Fallbacks
The project is built to be "Demo Ready." If no API keys are provided:
- **Gemini**: The backend will use heuristic-based text generation to simulate AI responses.
- **Firestore**: The server will serve data from an internal mock state.

## 📄 Documentation
- [Architecture](./docs/architecture.md)
- [API Reference](./docs/api.md)

---
Built for the **Google Cloud Hackathon**.
