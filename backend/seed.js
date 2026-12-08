require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Doctor = require('./models/Doctor');
const User = require('./models/User');
(async () => {
  await mongoose.connect(process.env.MONGO_URI);
  await Doctor.deleteMany({});
  await Doctor.insertMany([
    { name: 'Dr. Kruti Shah', specialization: 'Cardiology', consultationFee: 800, isAvailable: true },
    { name: 'Dr. Parth Pandya', specialization: 'Dermatology', consultationFee: 500, isAvailable: true },
    { name: 'Dr. Isha Patel', specialization: 'Paediatrics', consultationFee: 600, isAvailable: false },
  ]);
  await User.deleteOne({ email: 'doctor@medislot.test' });
  await User.create({ name: 'Dr. Demo', email: 'doctor@medislot.test', phone: '9999999999', role: 'doctor', password: await bcrypt.hash('Doctor@123', 10) });
  console.log('Seeded. Doctor login: doctor@medislot.test / Doctor@123');
  process.exit(0);
})();
