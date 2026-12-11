export const Logo = () => (
  <span className="logo">
    <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true">
      <rect width="36" height="36" rx="9" fill="#2453c9" stroke="#fff" />
      <path d="M8 26l7-8 5 4 8-11M22 11h6v6" fill="none" stroke="#fff" strokeWidth="3" />
    </svg>
    CareerTrack
  </span>
);

export const Footer = () => (
  <footer>
    <Logo />
    <p>Track applications, documents and results in one place.</p>
    <small>© {new Date().getFullYear()} CareerTrack. All rights reserved.</small>
  </footer>
);

const RULES = [[/.{8,}/, '8+ characters'], [/[a-z]/, 'lowercase'], [/[A-Z]/, 'uppercase'],
  [/\d/, 'number'], [/[^A-Za-z0-9]/, 'symbol']];
export const isStrong = (p) => RULES.every(([r]) => r.test(p));

export function Strength({ password }) {
  const missing = RULES.filter(([r]) => !r.test(password)).map(([, label]) => label);
  return (
    <div className="strength">
      <meter min="0" max="5" low="3" high="5" optimum="5" value={5 - missing.length} />
      <small>{missing.length ? `Add: ${missing.join(', ')}` : 'Strong password'}</small>
    </div>
  );
}
