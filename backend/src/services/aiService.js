const { GoogleGenerativeAI } = require('@google/generative-ai');
const dotenv = require('dotenv');

dotenv.config();

const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;

/**
 * Generates an event pulse summary for organizers
 */
async function generateEventPulseSummary(venueData, metrics) {
  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });
      const prompt = `
        You are an AI Venue Operations Assistant for "SmartVenue AI".
        Analyze the following real-time data for "${venueData.name}" and provide a concise, high-priority summary for organizers.
        Focus on congestion points, security alerts, and facility load.
        
        Data:
        - Gates: ${JSON.stringify(metrics.gates)}
        - Zones: ${JSON.stringify(metrics.zones)}
        - Facilities: ${JSON.stringify(metrics.facilities)}
        - Recent Incidents: ${JSON.stringify(metrics.incidents)}
        
        Format the response in 3-4 bullet points. Be professional and actionable.
      `;
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini Error:', error);
      return generateMockPulseSummary(venueData, metrics);
    }
  }
  return generateMockPulseSummary(venueData, metrics);
}

/**
 * Generates an attendee assistant response
 */
async function generateAssistantResponse(query, context) {
  if (genAI) {
    try {
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });
      const prompt = `
        You are "SmartVenue AI Assistant" at "${context.venueName}". 
        Help the attendee with their question: "${query}".
        Use this venue context:
        - User Seating: ${context.userZone}
        - Gate Status: ${JSON.stringify(context.gates)}
        - Facilities: ${JSON.stringify(context.facilities)}
        
        Provide a friendly, helpful, and concise response. If they ask about gates or washrooms, look for the lowest congestion.
      `;
      const result = await model.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini Error:', error);
      return generateMockAssistantResponse(query, context);
    }
  }
  return generateMockAssistantResponse(query, context);
}

// Mock fallbacks
function generateMockPulseSummary(venueData, metrics) {
  const highCongestionGates = metrics.gates.filter(g => g.congestionScore > 0.75).map(g => g.name);
  const totalIncidents = metrics.incidents.length;
  
  return `
    - Gate Load: ${highCongestionGates.length > 0 ? `High congestion at ${highCongestionGates.join(', ')}.` : 'Gate flow is within normal parameters.'}
    - Crowd Density: Zone ${metrics.zones[0].name} is reaching peak capacity.
    - Facilities: Food courts are currently at 80% load.
    - Security: ${totalIncidents} active incidents reported. Recommend mobilizing stewards to Sector B.
  `.trim();
}

function generateMockAssistantResponse(query, context) {
  if (query.toLowerCase().includes('gate')) {
    const bestGate = context.gates.sort((a, b) => a.waitTime - b.waitTime)[0];
    return `Based on your location in ${context.userZone}, I recommend using ${bestGate.name}. It currently has the shortest wait time of approximately ${bestGate.waitTime} minutes.`;
  }
  if (query.toLowerCase().includes('washroom') || query.toLowerCase().includes('toilet')) {
    const facility = context.facilities.find(f => f.type === 'WASHROOM' && f.congestionScore < 0.5) || context.facilities[0];
    return `The nearest washroom with low wait time is located at ${facility.name}.`;
  }
  return "I'm here to help you navigate the venue! You can ask me about the best gate to use, where to find food, or check washroom wait times.";
}

module.exports = {
  generateEventPulseSummary,
  generateAssistantResponse
};
