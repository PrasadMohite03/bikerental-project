const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const bookingRoutes = require('./routes/bookings.js');
const vehiclesData = require('./vehicles');
const Vehicle = require('./models/Vehicle');
const Booking = require('./models/Booking');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB Connected'))
  .catch(err => console.error('MongoDB Connection Error', err));

app.use('/api/auth', authRoutes);
app.use("/api/bookings",bookingRoutes);

// --- SEARCH ROUTE (fixed) ---
app.post('/api/vehicles/search', async (req, res) => {
  // destructure from req.body once
  const { startDate, endDate, startTime, endTime } = req.body || {};
  console.log('Req data', req.body);

  if (!startDate || !endDate || !startTime || !endTime) {
    return res.status(400).json({ error: 'Missing required parameters' });
  }

  try {
    const dayjs = require('dayjs');
    const customParseFormat = require('dayjs/plugin/customParseFormat');
    dayjs.extend(customParseFormat);

    // Figure out whether client sent AM/PM or 24-hour times
    const startHasAMPM = /[AaPp][Mm]/.test(startTime);
    const endHasAMPM = /[AaPp][Mm]/.test(endTime);
    const timeFormat = (startHasAMPM || endHasAMPM) ? 'hh:mm A' : 'HH:mm';

    // Parse datetimes safely using combined formats
    const startDateTime = dayjs(`${startDate} ${startTime}`, `YYYY-MM-DD ${timeFormat}`);
    const endDateTime = dayjs(`${endDate} ${endTime}`, `YYYY-MM-DD ${timeFormat}`);

    if (!startDateTime.isValid() || !endDateTime.isValid()) {
      return res.status(400).json({ error: 'Invalid date/time format' });
    }

    if (!endDateTime.isAfter(startDateTime)) {
      return res.status(400).json({ error: 'End datetime must be after start datetime' });
    }

    const durationMs = endDateTime.valueOf() - startDateTime.valueOf();

    // total days as float (e.g. 1.5 days)
    const totalDaysFloat = durationMs / (1000 * 60 * 60 * 24);

    // also compute whole days/hours/minutes for human-readable duration
    const durationDays = Math.floor(durationMs / (1000 * 60 * 60 * 24));
    const remainderAfterDays = durationMs % (1000 * 60 * 60 * 24);
    const durationHours = Math.floor(remainderAfterDays / (1000 * 60 * 60));
    const remainderAfterHours = remainderAfterDays % (1000 * 60 * 60);
    const durationMinutes = Math.floor(remainderAfterHours / (1000 * 60));

    // fetch vehicles & bookings from DB (or fallback to vehiclesData)
    const allVehicles = (await Vehicle.find().lean()) || vehiclesData || [];

    // Find bookings overlapping requested period (assuming Booking has start and end stored as ISO Date fields)
    // If your Booking schema stores separate date/time fields, adjust query accordingly.
    const bookings = await Booking.find({
      // bookings that start before requested end AND end after requested start => overlap
      startDate: { $lt: endDateTime.toDate() },
      endDate: { $gt: startDateTime.toDate() },
    }).lean();

    // helper to test overlap using dayjs objects
    const isOverlap = (aStart, aEnd, bStart, bEnd) => {
      return aStart.isBefore(bEnd) && bStart.isBefore(aEnd);
    };

    const results = allVehicles.map((vehicle) => {
      const calculatedPrice = Math.ceil(totalDaysFloat * (vehicle.pricePerDay || 0));
      const calculatedIncludedKm = Math.ceil(totalDaysFloat * (vehicle.includedKm || 0));

      // Compute availability per location
      const availability = {};
      (vehicle.locations || []).forEach((loc) => {
        let availableHere = true;

        // check bookings that reference this vehicle and this location
        const vehicleBookings = bookings.filter(
          (b) => b.vehicleId && b.vehicleId.toString() === (vehicle._id ? vehicle._id.toString() : vehicle.id)
        );

        for (const b of vehicleBookings) {
          // normalize booking start/end to dayjs objects
          let bStart = null;
          let bEnd = null;

          if (b.startDate && b.endDate) {
            bStart = dayjs(b.startDate);
            bEnd = dayjs(b.endDate);
          } else if (b.start && b.end) {
            bStart = dayjs(b.start);
            bEnd = dayjs(b.end);
          } else if (b.startDateStr && b.startTimeStr && b.endDateStr && b.endTimeStr) {
            // fallback if booking stored with separated strings (adjust as per your Booking schema)
            const bTimeHasAMPM = /[AaPp][Mm]/.test(b.startTimeStr);
            const bFmt = bTimeHasAMPM ? 'hh:mm A' : 'HH:mm';
            bStart = dayjs(`${b.startDateStr} ${b.startTimeStr}`, `YYYY-MM-DD ${bFmt}`);
            bEnd = dayjs(`${b.endDateStr} ${b.endTimeStr}`, `YYYY-MM-DD ${bFmt}`);
          }

          if (bStart && bEnd && bStart.isValid() && bEnd.isValid()) {
            if (isOverlap(startDateTime, endDateTime, bStart, bEnd)) {
              // if booking has location field, ensure it matches; otherwise assume booking blocks the vehicle
              if (!b.location || b.location === loc) {
                availableHere = false;
                break;
              }
            }
          }
        }

        availability[loc] = availableHere;
      });

      return {
        ...vehicle,
        calculatedPrice,
        calculatedIncludedKm,
        duration: `${durationDays} Days ${durationHours} Hours ${durationMinutes} Minutes`,
        availability,
      };
    });

    return res.json(results);
  } catch (err) {
    console.log('Error', err);
    return res.status(500).json({ error: 'Server Error', details: String(err) });
  }
});

// --- seeding vehicles (unchanged) ---
const seedVehicles = async () => {
  try {
    const collection = mongoose.connection.collection('vehicles');

    const existingVehicles = await collection.distinct('number');
    const newVehicles = vehiclesData.filter(
      (vehicle) => !existingVehicles.includes(vehicle.number),
    );

    if (newVehicles.length > 0) {
      const result = await Vehicle.insertMany(newVehicles, { ordered: false });
      console.log(
        `Vehicles seeded successfully: ${result.length} new vehicles added`,
      );
    } else {
      console.log('no vehicles to seed all data already exists');
    }
  } catch (err) {
    if (err && err.code === 11000) {
      console.log('Duplicate key error occurred');
    } else {
      console.log('Error seeding the vehicles', err);
    }
  }
};

seedVehicles();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Server running on port 3000'));
