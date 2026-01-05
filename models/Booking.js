const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  roomType: { type: String, required: true },
  apartment: { type: String, required: true },
  startTime: { type: Date, default: Date.now },
  endTime: { type: Date, required: true },
  status: { type: String, default: 'Confirmed' }
});

module.exports = mongoose.model('Booking', BookingSchema);