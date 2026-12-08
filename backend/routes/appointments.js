const router = require('express').Router();
const Appointment = require('../models/Appointment');
const Doctor = require('../models/Doctor');
const events = require('../events/appointmentEvents');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateAppointment = require('../middleware/validateAppointment');
const { STATUS_FLOW } = require('../config/constants');
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

router.post('/', authGuard, authorize('patient'), validateAppointment, wrap(async (req, res) => {
  const { doctorId, timeSlot, visitType = 'in-person' } = req.body;
  const date = req.appointmentDate;
  const doctor = await Doctor.findById(doctorId);
  if (!doctor || !doctor.isAvailable) return res.status(400).json({ success: false, message: 'Doctor not found or not available' });
  const clash = await Appointment.findOne({ doctorId, date, timeSlot, status: { $ne: 'cancelled' } });
  if (clash) return res.status(409).json({ success: false, message: 'This slot is already booked. Choose another slot.' });
  const fee = visitType === 'video' ? Math.round(doctor.consultationFee * 0.8) : doctor.consultationFee; // client fee ignored
  const appointmentNo = `MS${Date.now()}${Math.floor(100 + Math.random() * 900)}`;
  const appt = await Appointment.create({ appointmentNo, patientId: req.user.id, doctorId, date, timeSlot, visitType, fee });
  res.status(201).json({ success: true, data: appt }); // respond first
  events.emit('appointment-booked', { appointmentNo, doctorName: doctor.name, date: req.body.date, timeSlot }); // background work
}));

router.get('/my', authGuard, authorize('patient'), wrap(async (req, res) => {
  const data = await Appointment.find({ patientId: req.user.id }).sort({ date: -1 }).populate('doctorId', 'name specialization');
  res.json({ success: true, data });
}));

router.patch('/:id/cancel', authGuard, wrap(async (req, res) => {
  const appt = await Appointment.findById(req.params.id);
  if (!appt) return res.status(404).json({ success: false, message: 'Appointment not found' });
  if (String(appt.patientId) !== req.user.id) return res.status(403).json({ success: false, message: 'Not your appointment' });
  if (appt.status !== 'booked') return res.status(400).json({ success: false, message: 'Only booked appointments can be cancelled' });
  appt.status = 'cancelled';
  await appt.save();
  await appt.populate('doctorId', 'name specialization');
  res.json({ success: true, data: appt });
}));

router.patch('/:id/status', authGuard, authorize('doctor'), wrap(async (req, res) => {
  const appt = await Appointment.findById(req.params.id);
  if (!appt) return res.status(404).json({ success: false, message: 'Appointment not found' });
  const next = STATUS_FLOW[STATUS_FLOW.indexOf(appt.status) + 1];
  if (!next) return res.status(400).json({ success: false, message: `Cannot move on from "${appt.status}"` });
  if (req.body.status && req.body.status !== next) return res.status(400).json({ success: false, message: `Next allowed status is "${next}"` });
  appt.status = next;
  await appt.save();
  res.json({ success: true, data: appt });
}));
module.exports = router;
