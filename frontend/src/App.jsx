import { useEffect, useState } from 'react';
import AuthPage from './components/AuthPage.jsx';
import Tracker from './Tracker.jsx';

function getStoredUser() {
  const token = localStorage.getItem('token');
  if (!token) return null;

  try {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && typeof user.name === 'string' && typeof user.email === 'string') {
      return user;
    }
  } catch {
    // Invalid saved session data should fall back to the login screen.
  }

  localStorage.removeItem('token');
  localStorage.removeItem('user');
  return null;
}

// Shows the login page or the tracker, depending on the session
export default function App() {
  const [user, setUser] = useState(getStoredUser);

  const login = ({ token, user }) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setUser(user);
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  useEffect(() => {
    window.addEventListener('logout', logout);
    return () => window.removeEventListener('logout', logout);
  }, []);

  return user ? <Tracker user={user} onLogout={logout} /> : <AuthPage onLogin={login} />;
}
