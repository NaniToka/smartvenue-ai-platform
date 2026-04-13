const express = require('express');
const router = express.Router();
const { getDb } = require('../config/firebase');
const { generateEventPulseSummary, generateAssistantResponse } = require('../services/aiService');
const { recommendBestGate, explainRecommendation } = require('../services/recommendationService');

// Health Check
router.get('/health', (req, res) => res.json({ status: 'UP' }));

// 1. Get Venue State
router.get('/venues/:id/state', async (req, res) => {
  const db = getDb();
  if (!db) {
    // Return mock data if Firebase not configured
    return res.json(require('../utils/mockData').getMockState(req.params.id));
  }
  
  try {
    const venueId = req.params.id;
    const [gatesSnap, facilitiesSnap, zonesSnap, alertsSnap] = await Promise.all([
      db.collection('gates').where('venueId', '==', venueId).get(),
      db.collection('facilities').where('venueId', '==', venueId).get(),
      db.collection('zones').where('venueId', '==', venueId).get(),
      db.collection('alerts').where('venueId', '==', venueId).where('active', '==', true).get()
    ]);

    res.json({
      gates: gatesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })),
      facilities: facilitiesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })),
      zones: zonesSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })),
      alerts: alertsSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. AI Pulse for Admins
router.post('/ai/pulse', async (req, res) => {
  const { venueId, metrics } = req.body;
  const summary = await generateEventPulseSummary({ name: 'National Sports Arena' }, metrics);
  res.json({ summary });
});

// 3. AI Chat for Attendees
router.post('/ai/chat', async (req, res) => {
  const { query, context } = req.body;
  const response = await generateAssistantResponse(query, context);
  res.json({ response });
});

// 4. Recommendations
router.get('/recommendations/:venueId', async (req, res) => {
  const db = getDb();
  let gates = [];
  
  if (!db) {
    gates = require('../utils/mockData').getMockState(req.params.venueId).gates;
  } else {
    const snap = await db.collection('gates').where('venueId', '==', req.params.venueId).get();
    gates = snap.docs.map(doc => doc.data());
  }

  const bestGate = recommendBestGate(gates);
  res.json({
    recommendedGate: bestGate,
    explanation: explainRecommendation(bestGate, 'GATE')
  });
});

module.exports = router;
