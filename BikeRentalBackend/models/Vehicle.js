const mongoose = require("mongoose");

const vehicleSchema = new mongoose.Schema({
  name: { type: String, required: true },
  number: { type: String, unique: true, required: true },
  image: { type: String },
  locations: { type: [String], required: true },
  type: { type: String, required: true },
  pricePerDay: { type: Number, required: true },
  includedKm: { type: Number },
  totalPriceFor2Days: { type: Number },
  includedKmFor2Days: { type: Number },

  // Correct bookings structure
  bookings: [
    {
      startDate: { type: Date },
      endDate: { type: Date },
      location: { type: String }
    }
  ]
});

module.exports = mongoose.model("Vehicle", vehicleSchema);
