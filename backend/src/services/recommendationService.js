/**
 * Smart recommendation engine for venues
 */

function recommendBestGate(gates, userLocation = null) {
  if (!gates || gates.length === 0) return null;

  // Recommendation score: lower is better
  // Factors: waitTime (60%), congestionScore (40%)
  const scoredGates = gates.map(gate => {
    const score = (gate.waitTime * 0.6) + (gate.congestionScore * 10 * 0.4);
    return { ...gate, recommendationScore: score };
  });

  return scoredGates.sort((a, b) => a.recommendationScore - b.recommendationScore)[0];
}

function recommendFacility(facilities, type, userZone = null) {
  const filtered = facilities.filter(f => f.type === type);
  if (filtered.length === 0) return null;

  // Penalize high congestion
  const scored = filtered.map(f => {
    const score = (f.congestionScore * 10) + (f.waitTime || 0);
    return { ...f, recommendationScore: score };
  });

  return scored.sort((a, b) => a.recommendationScore - b.recommendationScore)[0];
}

function explainRecommendation(item, type) {
  if (type === 'GATE') {
    return `${item.name} is recommended because it has the lowest combined wait time (${item.waitTime} min) and congestion (${Math.round(item.congestionScore * 100)}%).`;
  }
  return `${item.name} is currently the least crowded ${type.toLowerCase()} facility nearby.`;
}

module.exports = {
  recommendBestGate,
  recommendFacility,
  explainRecommendation
};
