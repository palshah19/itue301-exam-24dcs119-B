import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function ProtectedRoute({ role, children }) {
  const { token, role: myRole } = useAuth();
  if (!token) return <Navigate to="/" replace />;
  if (role && myRole !== role) return <Navigate to="/my-appointments" replace />;
  return children;
}
