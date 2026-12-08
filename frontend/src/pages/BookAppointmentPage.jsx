import { useEffect, useState } from 'react';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
const SLOTS = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30'];
export default function BookAppointmentPage() {
  const { token, logout } = useAuth();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ doctorId: '', date: '', timeSlot: SLOTS[0], visitType: 'in-person' });
  const [result, setResult] = useState(null); // { ok, text }
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api('/doctors').then((r) => setDoctors(r.data)).catch(() => setResult({ ok: false, text: 'Could not load doctors.' })).finally(() => setLoading(false));
  }, []);

  // derived during render, not stored in state
  const doctor = doctors.find((d) => d._id === form.doctorId);
  const fee = doctor ? (form.visitType === 'video' ? Math.round(doctor.consultationFee * 0.8) : doctor.consultationFee) : null;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setResult(null);
    try {
      const r = await api('/appointments', { method: 'POST', token, body: form });
      setResult({ ok: true, text: `Booked. Your appointment number is ${r.data.appointmentNo}` });
    } catch (err) {
      if (err.status === 401) logout(); else setResult({ ok: false, text: err.message });
    } finally { setBusy(false); }
  };

  if (loading) return <main className="page"><p>Loading doctors…</p></main>;
  return (
    <main className="page page--narrow">
      <h1>Book an appointment</h1>
      <form className="panel" onSubmit={submit}>
        <label>Doctor
          <select value={form.doctorId} onChange={set('doctorId')} required>
            <option value="">Choose a doctor</option>
            {doctors.map((d) => <option key={d._id} value={d._id} disabled={!d.isAvailable}>
              {d.name}, {d.specialization} (₹{d.consultationFee}){d.isAvailable ? '' : ' - unavailable'}</option>)}
          </select>
        </label>
        <label>Date<input type="date" value={form.date} onChange={set('date')} min={new Date().toISOString().slice(0, 10)} required /></label>
        <label>Time slot<select value={form.timeSlot} onChange={set('timeSlot')}>{SLOTS.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label>Visit type
          <select value={form.visitType} onChange={set('visitType')}><option value="in-person">In person</option><option value="video">Video (20% off)</option></select>
        </label>
        <p className="fee-line">Payable fee: ₹{fee ?? '___'}</p>
        {result && <p className={result.ok ? 'success' : 'error'} role="status">{result.text}</p>}
        <button className="btn btn--action" disabled={busy}>{busy ? 'Booking…' : 'Confirm booking'}</button>
      </form>
    </main>
  );
}
