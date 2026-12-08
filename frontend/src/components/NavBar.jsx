import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function NavBar() {
  const { token, role, user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <nav className="nav">
      <Link to="/" className="nav__brand">MediSlot</Link>
      <div className="nav__links">
        {token && role === 'patient' && <><Link to="/book">Book</Link><Link to="/my-appointments">My appointments</Link></>}
        {token && role === 'doctor' && <Link to="/doctor">Doctor panel</Link>}
        {token ? <button className="btn btn--ghost" onClick={() => { logout(); navigate('/'); }}>Log out {user?.name?.split(' ')[0]}</button>
               : <Link to="/">Log in</Link>}
      </div>
    </nav>
  );
}
