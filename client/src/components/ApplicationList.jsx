import StatusBadge from './StatusBadge';

function formatDate(value) {
  if (!value) return '—';
  return new Intl.DateTimeFormat(undefined, { dateStyle: 'medium' }).format(
    new Date(value)
  );
}

function ApplicationList({ applications, onEdit, onDelete }) {
  return (
    <div className="panel table-panel">
      <div className="table-scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Company / role</th>
              <th scope="col">Status</th>
              <th scope="col">Location</th>
              <th scope="col">Applied</th>
              <th scope="col">Follow-up</th>
              <th scope="col"><span className="sr-only">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {applications.map((application) => (
              <tr key={application._id}>
                <td>
                  <div className="table-company">{application.company}</div>
                  <div className="table-role">
                    {application.jobLink ? (
                      <a
                        href={application.jobLink}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {application.role}
                      </a>
                    ) : (
                      application.role
                    )}
                  </div>
                </td>
                <td><StatusBadge status={application.status} /></td>
                <td>{application.location || '—'}</td>
                <td>{formatDate(application.appliedDate)}</td>
                <td>{formatDate(application.followUpDate)}</td>
                <td>
                  <div className="row-actions">
                    <button
                      className="text-button"
                      type="button"
                      onClick={() => onEdit(application)}
                    >
                      Edit
                    </button>
                    <button
                      className="text-button danger-text"
                      type="button"
                      onClick={() => onDelete(application)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ApplicationList;
