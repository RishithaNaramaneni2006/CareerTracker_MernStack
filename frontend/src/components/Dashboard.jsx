import { STATUSES } from '../constants.js';

// Counts per status; clicking one filters the list
export default function Dashboard({ jobs, selected, onSelect }) {
  const items = [
    ['', 'Total', jobs.length],
    ...STATUSES.map((s) => [s, s, jobs.filter((j) => j.status === s).length]),
  ];
  return (
    <nav className="stats" aria-label="Filter by status">
      {items.map(([value, label, count]) => (
        <button key={label} aria-pressed={selected === value} onClick={() => onSelect(value)}>
          <strong>{count}</strong> {label}
        </button>
      ))}
    </nav>
  );
}
