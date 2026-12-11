// All calls to the backend live here
export const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/+$/, '');

export async function fileRequest(path, options = {}) {
  const token = localStorage.getItem('token');
  let res;
  try {
    res = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        ...options.headers,
        ...(token && { Authorization: `Bearer ${token}` }),
      },
    });
  } catch {
    throw new Error('Cannot reach the server. Check that the backend is running.');
  }

  if (res.status === 401 && token) window.dispatchEvent(new Event('logout'));
  return res;
}

async function request(path = '', method = 'GET', body) {
  const token = localStorage.getItem('token');
  let res;
  try {
    res = await fetch(API_URL + path, {
      method,
      headers: {
        ...(body && { 'Content-Type': 'application/json' }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Cannot reach the server. Check that the backend is running.');
  }
  const data = await res.json().catch(() => ({}));
  // An expired token sends the user back to the login page
  if (res.status === 401 && token) window.dispatchEvent(new Event('logout'));
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const getJobs = () => request('/jobs');
export const createJob = (job) => request('/jobs', 'POST', job);
export const updateJob = (id, changes) => request(`/jobs/${id}`, 'PUT', changes);
export const deleteJob = (id) => request(`/jobs/${id}`, 'DELETE');
export const register = (details) => request('/auth/register', 'POST', details);
export const login = (details) => request('/auth/login', 'POST', details);
export const changePassword = (details) => request('/auth/password', 'PUT', details);
