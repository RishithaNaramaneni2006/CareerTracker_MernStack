import { STATUSES } from '../constants.js';

const WEEK = 7 * 24 * 60 * 60 * 1000;
const show = (date) => new Date(date).toLocaleDateString();

export default function JobCard({ job, onEdit, onDelete, onStatus }) {
  const active = !['Selected', 'Rejected'].includes(job.status);
  const lastChange = new Date(job.statusChangedAt || job.createdAt);
  const followUp = active && Date.now() - lastChange >= WEEK;

  return (
    <li className={job.status}>
      <h3>{job.company}</h3>
      <p>{job.role}{job.location && `, ${job.location}`}</p>
      {job.appliedDate && <p>Applied on {show(job.appliedDate)}</p>}
      {job.nextActionDate && <p>Next action: {show(job.nextActionDate)}</p>}
      {followUp && <p className="error">Follow up: no status change for 7 days or more</p>}
      {job.notes && <p>{job.notes}</p>}
      <select aria-label={`Status for ${job.company}`} value={job.status}
        onChange={(e) => onStatus(job._id, e.target.value)}>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <button onClick={() => onEdit(job)}>Edit</button>
      <button onClick={() => onDelete(job)}>Delete</button>
    </li>
  );
}