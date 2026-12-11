
import { useEffect, useState } from 'react';
import { Logo, Strength, isStrong } from './Shared.jsx';
import { changePassword, fileRequest } from '../services/api.js';

const DOCS = {
  photo: 'Profile photo',
  resume: 'Resume',
  tenth: '10th certificate',
  inter: 'Intermediate certificate',
  btech: 'B.Tech certificate',
  mtech: 'M.Tech certificate'
};

export default function Navbar({ user, onLogout }) {
  const [view, setView] = useState('');
  const [menu, setMenu] = useState(false);
  const [files, setFiles] = useState({});
  const [photo, setPhoto] = useState('');
  const [message, setMessage] = useState('');
  const [password, setPassword] = useState('');

  const getBlob = async (type) => {
    const res = await fileRequest(`/files/${type}`);

    if (!res.ok) {
      throw new Error('Could not open the file');
    }

    return URL.createObjectURL(await res.blob());
  };

  const load = async () => {
    try {
      const res = await fileRequest('/files');

      if (!res.ok) {
        throw new Error('Could not load your files');
      }

      const found = Object.fromEntries(
        (await res.json()).map((d) => [d.type, d.name])
      );

      setFiles(found);

      if (found.photo) {
        setPhoto(await getBlob('photo'));
      }
    } catch (err) {
      setMessage(err.message);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const upload = async (type, file) => {
    if (!file) return;

    const body = new FormData();
    body.append('file', file);

    try {
      const res = await fileRequest(`/files/${type}`, {
        method: 'PUT',
        body
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message || 'Upload failed');
      setMessage(data.message);

      await load();
    } catch (err) {
      setMessage(err.message || 'Upload failed');
    }
  };

  const download = async (type) => {
    try {
      const a = document.createElement('a');

      a.href = await getBlob(type);
      a.download = files[type];

      a.click();

      URL.revokeObjectURL(a.href);
    } catch (err) {
      setMessage(err.message);
    }
  };

  const savePassword = async (e) => {
    e.preventDefault();

    if (!isStrong(password)) {
      return setMessage('Choose a strong password.');
    }

    try {
      const current = new FormData(e.target).get('current');

      setMessage(
        (await changePassword({ current, password })).message
      );

      setPassword('');
    } catch (err) {
      setMessage(err.message);
    }
  };

  const open = (name) => {
    setView(name);
    setMenu(false);
    setMessage('');
  };

  // Close popup
  const closePopup = () => {
    setView('');
    setMessage('');
    setPassword('');
  };

  // Close popup when clicking outside
  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      closePopup();
    }
  };

  // Close popup using Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        closePopup();
      }
    };

    if (view) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [view]);

  const avatar = photo
    ? <img className="avatar" src={photo} alt="Profile" />
    : <span className="avatar">
        {user.name[0].toUpperCase()}
      </span>;

  return (
    <>
      <header>
        <Logo />

        <div className="account">
          <button
            onClick={() => setMenu(!menu)}
            aria-expanded={menu}
          >
            {avatar} {user.name}
          </button>

          {menu && (
            <div className="menu">
              {['Profile', 'Settings', 'About'].map((v) => (
                <button
                  key={v}
                  onClick={() => open(v)}
                >
                  {v}
                </button>
              ))}

              <button onClick={onLogout}>
                Log out
              </button>
            </div>
          )}
        </div>
      </header>

      {view && (
        <div
          className="overlay"
          onClick={handleOverlayClick}
        >
          <div
            className="panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="popup-title"
          >

            {/* TOP-RIGHT CLOSE BUTTON */}
            <button
              type="button"
              className="close-btn"
              aria-label="Close popup"
              title="Close"
              onClick={closePopup}
            >
              ×
            </button>

            <h2 id="popup-title">{view}</h2>

            {/* PROFILE */}
            {view === 'Profile' && (
              <>
                {avatar}

                <p>
                  {user.name}
                  <br />
                  {user.email}
                </p>

                {Object.entries(DOCS).map(([type, label]) => (
                  <div key={type}>
                    <label>
                      {label}

                      <input
                        type="file"
                        accept={
                          type === 'photo'
                            ? '.jpg,.jpeg,.png'
                            : '.pdf,.jpg,.jpeg,.png'
                        }
                        onChange={(e) =>
                          upload(type, e.target.files[0])
                        }
                      />
                    </label>

                    {files[type] && (
                      <button
                        type="button"
                        onClick={() => download(type)}
                      >
                        Download {files[type]}
                      </button>
                    )}
                  </div>
                ))}
              </>
            )}

            {/* SETTINGS */}
            {view === 'Settings' && (
              <form onSubmit={savePassword}>
                <label>
                  Current password

                  <input
                    name="current"
                    type="password"
                    required
                  />
                </label>

                <label>
                  New password

                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) =>
                      setPassword(e.target.value)
                    }
                  />
                </label>

                <Strength password={password} />

                <button className="primary">
                  Change password
                </button>
              </form>
            )}

            {/* ABOUT */}
            {view === 'About' && (
              <p>
                CareerTrack is a MERN app for tracking job
                applications and career documents.
              </p>
            )}

            {message && (
              <p role="status">{message}</p>
            )}

          </div>
        </div>
      )}
    </>
  );
}
