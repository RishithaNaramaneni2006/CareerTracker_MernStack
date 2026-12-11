
import { useEffect, useState } from 'react';
import * as api from './services/api.js';
import Navbar from './components/Navbar.jsx';
import Dashboard from './components/Dashboard.jsx';
import JobForm from './components/JobForm.jsx';
import JobList from './components/JobList.jsx';
import { Footer } from './components/Shared.jsx';
import Insights from './components/Insights.jsx';

export default function Tracker({ user, onLogout }) {
  const [jobs, setJobs] = useState([]);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadJobs = async () => setJobs(await api.getJobs());

  const run = async (action) => {
    try {
      setError('');
      await action();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };

  useEffect(() => {
    run(loadJobs).finally(() => setLoading(false));
  }, []);

  const saveJob = (job) =>
    run(async () => {
      if (editing) {
        await api.updateJob(editing._id, job);
      } else {
        await api.createJob(job);
      }

      setEditing(null);
      await loadJobs();
    });

  const changeStatus = (id, newStatus) =>
    run(async () => {
      await api.updateJob(id, { status: newStatus });
      await loadJobs();
    });

  const removeJob = (job) => {
    if (!window.confirm(`Delete the application to ${job.company}?`)) return;

    run(async () => {
      await api.deleteJob(job._id);

      if (editing?._id === job._id) {
        setEditing(null);
      }

      await loadJobs();
    });
  };

  const visibleJobs = jobs.filter(
    (job) =>
      job.company.toLowerCase().includes(search.trim().toLowerCase()) &&
      (!status || job.status === status)
  );

  // Next five upcoming follow-ups, soonest first
  const today = new Date().toLocaleDateString('en-CA');

  const upcoming = jobs
    .filter((j) => !['Selected', 'Rejected'].includes(j.status))
    .filter((j) => j.nextActionDate?.slice(0, 10) >= today)
    .sort((a, b) =>
      a.nextActionDate.localeCompare(b.nextActionDate)
    )
    .slice(0, 5);

  return (
    <>
      <Navbar user={user} onLogout={onLogout} />

      <main>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        {/* Application status dashboard */}
        <Dashboard
          jobs={jobs}
          selected={status}
          onSelect={setStatus}
        />

        {/* Upcoming follow-up reminders */}
        {upcoming.length > 0 && (
          <section>
            <h2>Coming up</h2>

            <ul>
              {upcoming.map((j) => (
                <li key={j._id}>
                  {new Date(j.nextActionDate).toLocaleDateString()}:
                  {' '}{j.company}, {j.status}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Job form and application list */}
        <div className="layout">
          <JobForm
            key={editing?._id || 'new'}
            job={editing}
            onSave={saveJob}
            onCancel={() => setEditing(null)}
          />

          <section>
            <input
              type="search"
              aria-label="Search by company"
              placeholder="Search by company"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            {loading ? (
              <p>Loading applications...</p>
            ) : (
              <JobList
                jobs={visibleJobs}
                onEdit={setEditing}
                onDelete={removeJob}
                onStatus={changeStatus}
              />
            )}
          </section>
        </div>

        {/* Career insights and additional tools */}
        <Insights jobs={jobs} />

      </main>

      <Footer />
    </>
  );
}
