const events = require('../events/appointmentEvents');
const delay = (ms) => new Promise((r) => setTimeout(r, ms));
events.on('appointment-booked', async ({ appointmentNo, doctorName, date, timeSlot }) => {
  try {
    console.log(`[REMINDER] start ${new Date().toISOString()} ${appointmentNo}`);
    await delay(2000); // simulated SMS
    console.log(`[REMINDER] done ${new Date().toISOString()} SMS: ${doctorName}, ${date}, ${timeSlot}`);
  } catch (e) {
    console.error('[REMINDER] failed:', e.message); // never crash the server
  }
});
