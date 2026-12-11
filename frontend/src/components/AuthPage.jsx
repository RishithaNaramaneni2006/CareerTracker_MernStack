import { useState } from 'react';
import * as api from '../services/api.js';
import { Logo, Footer, Strength, isStrong } from './Shared.jsx';

export default function AuthPage({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    const details = Object.fromEntries(new FormData(e.target));
    if (isSignup && !isStrong(details.password)) return setError('Choose a strong password.');
    setError('');
    setBusy(true);
    try {
      onLogin(await (isSignup ? api.register(details) : api.login(details)));
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  };

  return (
    <>
    <div className="auth">
      <aside>
        <h1><Logo /></h1>
        <p>Keep every application, interview and result in one place.</p>
      </aside>
      <form onSubmit={submit}>
        <h2>{isSignup ? 'Create your account' : 'Welcome back'}</h2>
        {isSignup && <label>Name<input name="name" required maxLength="60" /></label>}
        <label>Email<input name="email" type="email" required /></label>
        <label>
          Password
          <input name="password" type="password" required value={password}
            onChange={(e) => setPassword(e.target.value)} />
        </label>
        {isSignup && <Strength password={password} />}
        {error && <p className="error" role="alert">{error}</p>}
        <button className="primary" disabled={busy}>
          {busy ? 'Please wait...' : isSignup ? 'Sign up' : 'Log in'}
        </button>
        <button type="button" className="link" onClick={() => { setIsSignup(!isSignup); setError(''); }}>
          {isSignup ? 'Already have an account? Log in' : 'New here? Create an account'}
        </button>
      </form>
    </div>
    <Footer />
    </>
  );
}
