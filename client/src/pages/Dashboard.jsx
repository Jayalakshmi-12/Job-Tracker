import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';
import ErrorMessage from '../components/ErrorMessage';
import Loader from '../components/Loader';
import StatsCards from '../components/StatsCards';
import StatusBadge from '../components/StatusBadge';
import { api, getErrorMessage } from '../services/api';

function formatDate(value) {
  if (!value) return '—';
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(
    new Date(value)
  );
}

function Dashboard() {
  const [data, setData] = useState({ stats: null, applications: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [reload, setReload] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    async function loadDashboard() {
      setLoading(true);
      setError('');
      try {
        const [stats, applications] = await Promise.all([
          api.getStats({ signal: controller.signal }),
          api.getApplications({ sort: '-createdAt' }, { signal: controller.signal }),
        ]);
        setData({ stats, applications: applications.slice(0, 5) });
      } catch (requestError) {
        if (!controller.signal.aborted) {
          setError(getErrorMessage(requestError));
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadDashboard();
    return () => controller.abort();
  }, [reload]);

  if (loading) return <Loader label="Loading your dashboard..." />;
  if (error) {
    return (
      <ErrorMessage message={error} onRetry={() => setReload((value) => value + 1)} />
    );
  }

  return (
    <section>
      <div className="page-heading dashboard-heading">
        <div>
          <p className="eyebrow">YOUR JOB SEARCH, IN ONE PLACE</p>
          <h1>Good things take follow-up.</h1>
          <p className="page-subtitle">
            Keep your applications moving and know exactly where you stand.
          </p>
        </div>
        <Link className="button button-primary" to="/applications">
          + Add application
        </Link>
      </div>

      <StatsCards stats={data.stats} />

      <section className="panel recent-panel">
        <div className="section-heading">
          <div>
            <p className="eyebrow">LATEST ACTIVITY</p>
            <h2>Recent applications</h2>
          </div>
          <Link className="subtle-link" to="/applications">
            View all <span aria-hidden="true">→</span>
          </Link>
        </div>

        {data.applications.length ? (
          <div className="recent-list">
            {data.applications.map((application) => (
              <article className="recent-row" key={application._id}>
                <div className="company-avatar" aria-hidden="true">
                  {application.company.charAt(0).toUpperCase()}
                </div>
                <div className="recent-details">
                  <strong>{application.company}</strong>
                  <span>{application.role}</span>
                </div>
                <StatusBadge status={application.status} />
                <time dateTime={application.appliedDate}>
                  {formatDate(application.appliedDate)}
                </time>
              </article>
            ))}
          </div>
        ) : (
          <EmptyState
            title="Your tracker is ready"
            message="Add your first application to start building your pipeline."
            action={
              <Link className="button button-primary" to="/applications">
                Add your first application
              </Link>
            }
          />
        )}
      </section>
    </section>
  );
}

export default Dashboard;
