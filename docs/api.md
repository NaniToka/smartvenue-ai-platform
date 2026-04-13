# API Reference - SmartVenue AI

Base URL: `http://localhost:5001/api`

## Endpoints

### 1. Venue State
`GET /venues/:id/state`
Returns the current real-time state of gates, facilities, and alerts.

**Response Example:**
```json
{
  "gates": [...],
  "facilities": [...],
  "zones": [...],
  "alerts": [...]
}
```

### 2. AI Chat
`POST /ai/chat`
Ask the AI assistant for help.

**Request:**
```json
{
  "query": "Which gate is fastest?",
  "context": {
    "venueName": "...",
    "gates": [...]
  }
}
```

### 3. AI Pulse (Admin)
`POST /ai/pulse`
Get a high-level summary of the event state.

**Request:**
```json
{
  "venueId": "v1",
  "metrics": { "gates": [...], "zones": [...] }
}
```

### 4. Recommendations
`GET /recommendations/:venueId`
Get the best entry/exit gate with an explanation.

### 5. Health
`GET /health`
Returns `{"status": "UP"}`
