import JobCard from './JobCard.jsx';

export default function JobList({ jobs, ...actions }) {
  if (!jobs.length) return <p>No applications to show. Add one or change the filter.</p>;
  return <ul>{jobs.map((job) => <JobCard key={job._id} job={job} {...actions} />)}</ul>;
}
