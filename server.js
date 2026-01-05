const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/bookings', bookingRoutes);
// Basic Route for Testing
app.get('/', (req, res) => {
  res.send('Silent-Queue Backend is running!');
});

const PORT = process.env.PORT || 5000;

// Connect to MongoDB (We will add the URL in the next step)
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(PORT, '0.0.0.0',() => console.log(`Server running on port ${PORT} and listening to network`));
  })
  .catch(err => console.log(err));