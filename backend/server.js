require('dotenv').config();
const mongoose = require('mongoose');
const app = require('./app');
require('./listeners/reminderListener'); // register listener once at start
const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => { console.log('MongoDB connected'); app.listen(PORT, () => console.log(`API running on ${PORT}`)); })
  .catch((e) => { console.error('DB connection failed:', e.message); process.exit(1); });
