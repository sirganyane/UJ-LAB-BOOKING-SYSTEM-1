const express = require('express');
const cors = require('cors');
require('dotenv').config();

const authRoutes = require('./routes/auth');
const labRoutes = require('./routes/labs');
const bookingRoutes = require('./routes/bookings');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Mount Modular Routes
app.use('/auth', authRoutes);
app.use('/labs', labRoutes);
app.use('/bookings', bookingRoutes);

const PORT = process.env.PORT || 10000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});

// Add this near the top of server.js
app.get('/', (req, res) => {
  res.send('UJ Lab Booking System API is ONLINE');
});