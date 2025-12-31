const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Booking = require('../models/Booking');
const Vehicle = require('../models/Vehicle');

const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({error: 'Access denied'});

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (err) {
    res.status(403).json({error: 'Invalid token'});
  }
};

router.post('/create', authenticateToken, async (req, res) => {
  const {
    vehicleId,
    startDate,
    startTime,
    endDate,
    endTime,
    location,
    totalPrice,
  } = req.body;

  if (
    !vehicleId ||
    !startDate ||
    !startTime ||
    !endDate ||
    !endTime ||
    !location ||
    !totalPrice
  ) {
    return res.status(400).json({error: 'Missing required fields'});
  }

  try {
    const booking = new Booking({
      userId: req.userId,
      vehicleId,
      startDate,
      endDate,
      startTime,
      endTime,
      location,
      totalPrice,
      status: 'Confirmed',
    });

    await booking.save();

    await Vehicle.findByIdAndUpdate(vehicleId, {
      $push: {bookings: {startDate, endDate, location}},
    });

    res.json({
      message: 'Booking successful',
      booking,
    });
  } catch (err) {
    console.error('Error', err);
  }
});

router.get('/user', authenticateToken, async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.userId })
      .populate('vehicleId', 'name image')
      .sort({ createdAt: -1 });

    if (!bookings.length) {
      return res.json({ message: 'No bookings found for this user' });
    }

    res.json(bookings);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});


module.exports = router;
