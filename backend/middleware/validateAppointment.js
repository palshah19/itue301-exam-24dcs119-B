const mongoose = require('mongoose');
const { SLOTS, VISIT_TYPES } = require('../config/constants');
module.exports = (req, res, next) => {
  const { doctorId, date, timeSlot, visitType } = req.body;
  const bad = (message) => res.status(400).json({ success: false, message });
  if (!mongoose.isValidObjectId(doctorId)) return bad('doctorId is not a valid id');
  if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return bad('date must be YYYY-MM-DD');
  const d = new Date(`${date}T00:00:00.000Z`); // midnight UTC
  if (isNaN(d)) return bad('date is invalid');
  const today = new Date(); today.setUTCHours(0, 0, 0, 0);
  if (d < today) return bad('date cannot be in the past');
  if (!SLOTS.includes(timeSlot)) return bad(`timeSlot must be one of ${SLOTS.join(', ')}`);
  if (visitType !== undefined && !VISIT_TYPES.includes(visitType)) return bad('visitType must be in-person or video');
  req.appointmentDate = d;
  next();
};
