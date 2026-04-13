const { setupFirebase, getDb } = require('../config/firebase');
const dotenv = require('dotenv');

dotenv.config();
setupFirebase();

const db = getDb();

const seedData = async () => {
  if (!db) {
    console.error('Firestore not initialized. Cannot seed.');
    return;
  }

  const VENUE_ID = 'v1';

  // 1. Venue
  await db.collection('venues').doc(VENUE_ID).set({
    name: 'National Sports Arena',
    location: 'Central Plaza',
    capacity: 85000
  });

  // 2. Gates
  const gates = [
    { name: 'Gate 1 (North)', congestionScore: 0.1, waitTime: 2, status: 'OPEN', venueId: VENUE_ID },
    { name: 'Gate 2 (East)', congestionScore: 0.3, waitTime: 5, status: 'OPEN', venueId: VENUE_ID },
    { name: 'Gate 3 (South)', congestionScore: 0.05, waitTime: 1, status: 'OPEN', venueId: VENUE_ID },
    { name: 'Gate 4 (West)', congestionScore: 0.8, waitTime: 20, status: 'OPEN', venueId: VENUE_ID }
  ];

  for (const gate of gates) {
    await db.collection('gates').add(gate);
  }

  // 3. Facilities
  const facilities = [
    { name: 'Food Court East', type: 'FOOD', congestionScore: 0.4, waitTime: 5, venueId: VENUE_ID },
    { name: 'Food Court West', type: 'FOOD', congestionScore: 0.2, waitTime: 2, venueId: VENUE_ID },
    { name: 'Washroom A', type: 'WASHROOM', congestionScore: 0.6, waitTime: 3, venueId: VENUE_ID },
    { name: 'Washroom B', type: 'WASHROOM', congestionScore: 0.1, waitTime: 0, venueId: VENUE_ID }
  ];

  for (const fac of facilities) {
    await db.collection('facilities').add(fac);
  }

  // 4. Zones
  const zones = [
    { name: 'North Stand', occupancy: 0.7, status: 'MEDIUM', venueId: VENUE_ID },
    { name: 'South Stand', occupancy: 0.3, status: 'LOW', venueId: VENUE_ID },
    { name: 'East Stand', occupancy: 0.5, status: 'MEDIUM', venueId: VENUE_ID },
    { name: 'West Stand', occupancy: 0.9, status: 'CRITICAL', venueId: VENUE_ID }
  ];

  for (const zone of zones) {
    await db.collection('zones').add(zone);
  }

  console.log('Seed completed successfully');
};

seedData().then(() => process.exit(0)).catch(err => {
  console.error(err);
  process.exit(1);
});
