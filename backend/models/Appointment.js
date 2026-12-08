const mongoose = require('mongoose');
const { SLOTS, VISIT_TYPES } = require('../config/constants');
const appointmentSchema = new mongoose.Schema({
  appointmentNo: { type: String, required: true, unique: true },
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor', required: true },
  date: { type: Date, required: true },
  timeSlot: { type: String, enum: SLOTS, required: true },
  visitType: { type: String, enum: VISIT_TYPES, default: 'in-person' },
  fee: { type: Number, min: 0 },
  status: { type: String, enum: ['booked', 'checked-in', 'in-consultation', 'completed', 'cancelled'], default: 'booked' },
}, { timestamps: true });
appointmentSchema.index({ doctorId: 1, date: 1, timeSlot: 1 });
appointmentSchema.index({ patientId: 1, date: -1 });
module.exports = mongoose.model('Appointment', appointmentSchema);
