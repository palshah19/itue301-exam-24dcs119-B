const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const wrap = (fn) => (req, res, next) => fn(req, res, next).catch(next);

router.post('/register', wrap(async (req, res) => {
  const { name, email, password, phone } = req.body;
  if (!password || password.length < 6) return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
  const user = await User.create({ name, email, phone, password: await bcrypt.hash(password, 10), role: 'patient' }); // role forced
  res.status(201).json({ success: true, data: { id: user._id, name: user.name, email: user.email, role: user.role } });
}));

router.post('/login', wrap(async (req, res) => {
  const { email, password } = req.body;
  const user = email && (await User.findOne({ email: String(email).toLowerCase() }).select('+password'));
  if (!user || !(await bcrypt.compare(String(password || ''), user.password)))
    return res.status(401).json({ success: false, message: 'Invalid email or password' });
  const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ success: true, token, user: { id: user._id, name: user.name, role: user.role } });
}));
module.exports = router;
