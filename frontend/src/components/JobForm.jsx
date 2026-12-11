import { useState } from 'react';
import { STATUSES } from '../constants.js';

const EMPTY = { company: '', role: '', location: '', appliedDate: '', nextActionDate: '',
  notes: '', status: 'Applied' };

const toInput = (date) => date?.slice(0, 10) || '';

export default function JobForm({ job, onSave, onCancel }) {
  const [form, setForm] = useState(
    job
      ? { ...EMPTY, ...job, appliedDate: toInput(job.appliedDate),
          nextActionDate: toInput(job.nextActionDate) }
      : EMPTY
  );
  const [message, setMessage] = useState('');
  const [saving, setSaving] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.company.trim() || !form.role.trim()) {
      return setMessage('Enter both a company and a role.');
    }
    setMessage('');
    setSaving(true);
    const saved = await onSave({
      ...form,
      appliedDate: form.appliedDate || (job ? null : undefined),
    });
    setSaving(false);
    if (saved && !job) setForm(EMPTY);
  };

  const field = (name, label, props) => (
    <label>
      {label}
      <input name={name} value={form[name]} onChange={change} {...props} />
    </label>
  );

  return (
    <form onSubmit={submit}>
      <h2>{job ? 'Edit application' : 'Add application'}</h2>
      {field('company', 'Company', { required: true })}
      {field('role', 'Job role', { required: true })}
      {field('location', 'Location')}
      {field('appliedDate', 'Application date', { type: 'date' })}
      {field('nextActionDate', 'Next action date (test or interview)', { type: 'date' })}
      <label>
        Status
        <select name="status" value={form.status} onChange={change}>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </label>
      <label>
        Notes
        <textarea name="notes" rows="3" maxLength="1000" value={form.notes} onChange={change} />
      </label>
      {message && <p className="error" role="alert">{message}</p>}
      <button className="primary" disabled={saving}>
        {saving ? 'Saving...' : job ? 'Save changes' : 'Add application'}
      </button>
      {job && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}