import { createContext, useContext, useState } from 'react';
const Ctx = createContext(null);
export const useAuth = () => useContext(Ctx);
const EMPTY = { user: null, token: null, role: null };
export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    try { return JSON.parse(localStorage.getItem('auth')) || EMPTY; } catch { return EMPTY; }
  });
  const login = (token, user) => {
    const a = { user, token, role: user.role };
    setAuth(a);
    try { localStorage.setItem('auth', JSON.stringify(a)); } catch { /* ignore */ }
  };
  const logout = () => { setAuth(EMPTY); try { localStorage.removeItem('auth'); } catch { /* ignore */ } };
  return <Ctx.Provider value={{ ...auth, login, logout }}>{children}</Ctx.Provider>;
}
