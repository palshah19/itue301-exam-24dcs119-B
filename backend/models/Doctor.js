const mongoose = require('mongoose');

const DoctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String },
  specialisation: { type: String, required: true },
  available: { type: Boolean, default: true }
});

module.exports = mongoose.model('Doctor', DoctorSchema);
