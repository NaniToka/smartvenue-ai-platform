# System Architecture - SmartVenue AI

## Overview
SmartVenue AI follows a modern full-stack architecture designed for real-time responsiveness and high availability.

## Component Flow

### 1. Real-time Data Sync
- **Admin Actions**: When an admin updates a gate status or sends an alert, the change is written to **Firestore**.
- **Attendee Sync**: The Attendee Dashboard listens to Firestore snapshots (or polls the API) to reflect changes within seconds.
- **Backend Role**: The backend provides the heavy-lifting logic for recommendations and AI processing.

### 2. AI Request Flow
1. User asks a question in the AI Assistant (Frontend).
2. Frontend sends request to `/api/ai/chat` (Backend) with current context (location, local gate stats).
3. Backend checks for `GEMINI_API_KEY`:
   - **If exists**: Calls Gemini Pro.
   - **If missing**: Uses `MockAIService` heuristics.
4. Response is returned to user.

### 3. Recommendation Logic
1. Backend fetches current state of all gates.
2. Logic calculates a "Congestion Score" (Weight: 60% wait time, 40% occupancy).
3. Best gate is selected and an explanation is generated.

## Deployment Diagram
```mermaid
graph TD
    User([Attendee]) --> Frontend[React Frontend]
    Admin([Organizer]) --> AdminDashboard[Admin Panel]
    
    Frontend --> CloudRunB[Backend API - Cloud Run]
    AdminDashboard --> CloudRunB
    
    CloudRunB --> Firestore[(Firestore)]
    CloudRunB --> Gemini[Gemini AI]
    
    subgraph Google Cloud Platform
        CloudRunB
        Firestore
        Gemini
    end
```

## Resilience Strategy
- **Mock Mode**: The application is explicitly designed to function without actual cloud credentials for demo/hackathon purposes.
- **Environment Variables**: All critical keys are managed via env vars.
