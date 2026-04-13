import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const MOCK_DATA = {
  gates: [
    { id: 'g1', name: 'Gate 1 (North)', congestionScore: 0.8, waitTime: 15, status: 'OPEN' },
    { id: 'g2', name: 'Gate 2 (East)', congestionScore: 0.4, waitTime: 5, status: 'OPEN' },
    { id: 'g3', name: 'Gate 3 (South)', congestionScore: 0.2, waitTime: 3, status: 'OPEN' },
    { id: 'g4', name: 'Gate 4 (West)', congestionScore: 0.9, waitTime: 25, status: 'OPEN' }
  ],
  facilities: [
    { id: 'f1', name: 'Food Court East', type: 'FOOD', congestionScore: 0.7, waitTime: 12 },
    { id: 'f2', name: 'Food Court West', type: 'FOOD', congestionScore: 0.3, waitTime: 4 },
    { id: 'f3', name: 'Washroom A', type: 'WASHROOM', congestionScore: 0.5, waitTime: 2 },
    { id: 'f4', name: 'Washroom B', type: 'WASHROOM', congestionScore: 0.1, waitTime: 0 }
  ],
  alerts: [
    { id: 'a1', message: 'Gate 3 is now offering fast-track for Section B attendees.', type: 'INFO' }
  ]
};

export const venueService = {
  async getVenueState(venueId: string) {
    try {
      const response = await axios.get(`${API_URL}/venues/${venueId}/state`);
      return response.data;
    } catch (err) {
      console.warn('API Error, using mock data');
      return MOCK_DATA;
    }
  },

  async getRecommendation(venueId: string) {
    try {
      const response = await axios.get(`${API_URL}/recommendations/${venueId}`);
      return response.data;
    } catch (err) {
      return {
        recommendedGate: MOCK_DATA.gates[2],
        explanation: "Gate 3 is recommended because it has the lowest combined wait time (3 min) and congestion (20%)."
      };
    }
  },

  async askAI(query: string, context: any) {
    try {
      const response = await axios.post(`${API_URL}/ai/chat`, { query, context });
      return response.data;
    } catch (err) {
      return { 
        response: `As your AI assistant at ${context.venueName}, I suggest checking ${context.gates[2].name} for the quickest way out. Is there anything else I can help with?`
      };
    }
  },

  async getAIPulse(venueId: string, metrics: any) {
    try {
      const response = await axios.post(`${API_URL}/ai/pulse`, { venueId, metrics });
      return response.data;
    } catch (err) {
      return {
        summary: "- Gate Load: High congestion at Gate 4.\n- Crowd Density: North Stand is reaching peak capacity.\n- Facilities: Washroom B is the most efficient choice currently.\n- Security: Mobilize stewards to Entry Plaza."
      };
    }
  },

  async sendAlert(venueId: string, alert: any) {
    try {
      const response = await axios.post(`${API_URL}/alerts`, { venueId, ...alert });
      return response.data;
    } catch (err) {
      console.warn('API Error sending alert');
      return { success: true };
    }
  }
};
