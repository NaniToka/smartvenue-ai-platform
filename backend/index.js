const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { setupFirebase } = require('./src/config/firebase');
const apiRoutes = require('./src/routes/api');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8080;

// Initialize Firebase (will fallback to mock if env not provided)
try {
  setupFirebase();
} catch (error) {
  console.error('Firebase Setup Failed:', error.message);
}

// Middleware
app.use(cors());
app.use(express.json());

// Basic Request Logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Routes
app.use('/api', apiRoutes);

// Health Check
app.get('/health', (req, res) => res.json({ status: 'OK', timestamp: new Date() }));

// Error Handling
app.use((err, req, res, next) => {
  console.error('SERVER_ERROR:', err.stack);
  res.status(500).json({ error: 'Internal Server Error', details: err.message });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`SmartVenue AI API is live on port ${PORT}`);
});
