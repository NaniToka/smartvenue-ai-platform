/**
 * Mock data for demo mode
 */

const getMockState = (venueId) => ({
  venue: {
    id: venueId,
    name: 'National Sports Arena',
    location: 'Central Plaza'
  },
  gates: [
    { id: 'g1', name: 'Gate 1 (North)', congestionScore: 0.8, waitTime: 15, status: 'OPEN', type: 'GATE' },
    { id: 'g2', name: 'Gate 2 (East)', congestionScore: 0.4, waitTime: 5, status: 'OPEN', type: 'GATE' },
    { id: 'g3', name: 'Gate 3 (South)', congestionScore: 0.2, waitTime: 3, status: 'OPEN', type: 'GATE' },
    { id: 'g4', name: 'Gate 4 (West)', congestionScore: 0.9, waitTime: 25, status: 'OPEN', type: 'GATE' }
  ],
  facilities: [
    { id: 'f1', name: 'Food Court East', type: 'FOOD', congestionScore: 0.7, waitTime: 12 },
    { id: 'f2', name: 'Food Court West', type: 'FOOD', congestionScore: 0.3, waitTime: 4 },
    { id: 'f3', name: 'Washroom A', type: 'WASHROOM', congestionScore: 0.5, waitTime: 2 },
    { id: 'f4', name: 'Washroom B', type: 'WASHROOM', congestionScore: 0.1, waitTime: 0 },
    { id: 'f5', name: 'Merch Store North', type: 'MERCH', congestionScore: 0.6, waitTime: 8 }
  ],
  zones: [
    { id: 'z1', name: 'North Stand', occupancy: 0.85, status: 'HIGH' },
    { id: 'z2', name: 'South Stand', occupancy: 0.40, status: 'LOW' },
    { id: 'z3', name: 'East Stand', occupancy: 0.65, status: 'MEDIUM' },
    { id: 'z4', name: 'West Stand', occupancy: 0.95, status: 'CRITICAL' }
  ],
  alerts: [
    { id: 'a1', message: 'Heavy traffic at Gate 4. Please use Gate 3 for faster entry.', type: 'ADVISORY' }
  ],
  incidents: [
    { id: 'i1', type: 'MEDICAL', severity: 'MEDIUM', status: 'RESPONDING' }
  ]
});

module.exports = { getMockState };
