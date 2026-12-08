const router = require('express').Router();
const mongoose = require('mongoose');
const Doctor = require('../models/Doctor');
const cache = require('../config/cache');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);
const KEY = 'doctors:all';

router.get('/', wrap(async (req, res) => {
  const cached = cache.get(KEY);
  if (cached) { res.set('X-Cache', 'HIT'); return res.json({ success: true, data: cached }); }
  const doctors = await Doctor.find().lean();
  cache.set(KEY, doctors);
  res.set('X-Cache', 'MISS');
  res.json({ success: true, data: doctors });
}));

router.patch('/:id', authGuard, authorize('doctor'), wrap(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: 'Invalid doctor id' });
  const doctor = await Doctor.findById(req.params.id);
  if (!doctor) return res.status(404).json({ success: false, message: 'Doctor not found' });
  doctor.isAvailable = !doctor.isAvailable;
  await doctor.save();
  cache.del(KEY); // next GET is a MISS
  res.json({ success: true, data: doctor });
}));
module.exports = router;
