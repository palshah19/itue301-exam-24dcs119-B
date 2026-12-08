import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import { useAuth } from '../context/AuthContext';
export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setError(''); setBusy(true);
    try {
      if (mode === 'register') await api('/auth/register', { method: 'POST', body: form });
      const res = await api('/auth/login', { method: 'POST', body: { email: form.email, password: form.password } });
      login(res.token, res.user);
      navigate(res.user.role === 'doctor' ? '/doctor' : '/book');
    } catch (err) { setError(err.message); } finally { setBusy(false); }
  };

  return (
    <main className="page page--narrow">
      <h1>{mode === 'login' ? 'Book your visit without the phone queue' : 'Create your patient account'}</h1>
      <form className="panel" onSubmit={submit}>
        {mode === 'register' && <>
          <label>Full name<input value={form.name} onChange={set('name')} required /></label>
          <label>Phone (10 digits)<input value={form.phone} onChange={set('phone')} pattern="\d{10}" required /></label>
        </>}
        <label>Email<input type="email" value={form.email} onChange={set('email')} required /></label>
        <label>Password<input type="password" value={form.password} onChange={set('password')} minLength={6} required /></label>
        {error && <p className="error" role="alert">{error}</p>}
        <button className="btn btn--action" disabled={busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Log in' : 'Create account'}</button>
        <button type="button" className="btn btn--ghost" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setError(''); }}>
          {mode === 'login' ? 'New patient? Register' : 'Have an account? Log in'}
        </button>
      </form>
    </main>
  );
}
