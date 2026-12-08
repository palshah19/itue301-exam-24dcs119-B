import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
import AppointmentCard from '../components/AppointmentCard';
const STATUSES = ['All', 'booked', 'checked-in', 'in-consultation', 'completed', 'cancelled'];
export default function MyAppointmentsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('All');
  const [type, setType] = useState('All');

  useEffect(() => {
    api('/appointments/my', { token })
      .then((r) => setAppointments(r.data))
      .catch((err) => {
        if (err.status === 401) { logout(); navigate('/'); }
        else setError('Unable to load your appointments. Please try again.');
      })
      .finally(() => setLoading(false));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const cancel = async (appointmentNo) => {
    const target = appointments.find((a) => a.appointmentNo === appointmentNo);
    try {
      const r = await api(`/appointments/${target._id}/cancel`, { method: 'PATCH', token });
      setAppointments((list) => list.map((a) => (a._id === target._id ? r.data : a))); // no re-fetch
    } catch (err) {
      if (err.status === 401) { logout(); navigate('/'); } else setError(err.message);
    }
  };

  const visible = appointments.filter((a) => (status === 'All' || a.status === status) && (type === 'All' || a.visitType === type));

  return (
    <main className="page">
      <h1>My appointments</h1>
      <div className="filters">
        <label>Status<select value={status} onChange={(e) => setStatus(e.target.value)}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select></label>
        <label>Visit type<select value={type} onChange={(e) => setType(e.target.value)}>{['All', 'in-person', 'video'].map((s) => <option key={s}>{s}</option>)}</select></label>
      </div>
      {loading && <p>Loading your appointments…</p>}
      {error && <p className="error" role="alert">{error}</p>}
      {!loading && !error && visible.length === 0 && <p>No appointments match. Book one from the Book page.</p>}
      <div className="list">
        {visible.map((a) => (
          <AppointmentCard key={a._id} appointmentNo={a.appointmentNo} doctorName={a.doctorId?.name ?? 'Doctor'} date={a.date}
            timeSlot={a.timeSlot} visitType={a.visitType} status={a.status} fee={a.fee} onCancel={cancel} />
        ))}
      </div>
    </main>
  );
}
