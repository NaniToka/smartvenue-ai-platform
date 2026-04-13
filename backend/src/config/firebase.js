const admin = require('firebase-admin');
const dotenv = require('dotenv');

dotenv.config();

const setupFirebase = () => {
  if (process.env.FIREBASE_SERVICE_ACCOUNT) {
    try {
      const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
        databaseURL: process.env.FIREBASE_DATABASE_URL
      });
      console.log('Firebase initialized with Service Account');
    } catch (error) {
      console.error('Failed to initialize Firebase with Service Account:', error);
      console.warn('Falling back to local mock mode');
    }
  } else {
    console.warn('FIREBASE_SERVICE_ACCOUNT not found in environment. Running in demo/mock mode.');
  }
};

const getDb = () => {
  try {
    return admin.firestore();
  } catch (error) {
    return null; // Handle mock mode in services
  }
};

module.exports = { setupFirebase, getDb, admin };
