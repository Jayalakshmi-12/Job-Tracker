import { Link } from 'react-router-dom';

const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'];

function StatsCards({ stats }) {
  return (
    <div className="stats-grid">
      {STATUSES.map((status) => (
        <Link
          className={`stat-card stat-${status.toLowerCase()}`}
          to={`/applications?status=${encodeURIComponent(status)}`}
          key={status}
        >
          <span className="stat-label">{status}</span>
          <strong>{stats[status]}</strong>
          <span className="stat-caption">
            {stats[status] === 1 ? 'application' : 'applications'}
          </span>
        </Link>
      ))}
    </div>
  );
}

export default StatsCards;
