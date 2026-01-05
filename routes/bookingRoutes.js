const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// 1. GET all bookings (To show on the Home Screen or My Queue)
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ startTime: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. POST a new booking (When clicking "OCCUPY")
router.post('/occupy', async (req, res) => {
  const { roomType, apartment, durationMinutes } = req.body;
  
  const startTime = new Date();
  const endTime = new Date(startTime.getTime() + durationMinutes * 60000);

  const newBooking = new Booking({
    roomType,
    apartment,
    startTime,
    endTime,
  });

  try {
    const savedBooking = await newBooking.save();
    res.status(201).json(savedBooking);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});
router.delete('/:id', async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id);
    res.json({ message: 'Booking deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;