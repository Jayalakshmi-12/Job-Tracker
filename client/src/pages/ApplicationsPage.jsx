import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ApplicationForm from '../components/ApplicationForm';
import ApplicationList from '../components/ApplicationList';
import ConfirmDialog from '../components/ConfirmDialog';
import EmptyState from '../components/EmptyState';
import ErrorMessage from '../components/ErrorMessage';
import Filters from '../components/Filters';
import Loader from '../components/Loader';
import useApplications from '../hooks/useApplications';

function ApplicationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const status = searchParams.get('status') || '';
  const {
    applications,
    canRetryLoad,
    clearFeedback,
    createApplication,
    deleteApplication,
    error,
    loading,
    retryLoad,
    search,
    setSearch,
    success,
    updateApplication,
  } = useApplications(status);
  const [formApplication, setFormApplication] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  function changeStatus(value) {
    const nextParams = new URLSearchParams(searchParams);
    if (value) nextParams.set('status', value);
    else nextParams.delete('status');
    setSearchParams(nextParams);
  }

  async function saveApplication(values) {
    const saved = formApplication
      ? await updateApplication(formApplication._id, values)
      : await createApplication(values);

    if (saved) {
      setShowForm(false);
      setFormApplication(null);
    }
  }

  async function confirmDelete() {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      const deleted = await deleteApplication(deleteTarget._id);
      if (deleted) setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  }

  function startEdit(application) {
    clearFeedback();
    setFormApplication(application);
    setShowForm(true);
  }

  function closeForm() {
    clearFeedback();
    setShowForm(false);
    setFormApplication(null);
  }

  return (
    <section>
      <div className="page-heading">
        <div>
          <p className="eyebrow">APPLICATION PIPELINE</p>
          <h1>Applications</h1>
          <p className="page-subtitle">
            Every opportunity, organized from first look to final offer.
          </p>
        </div>
        {!showForm && (
          <button
            className="button button-primary"
            type="button"
            onClick={() => {
              clearFeedback();
              setFormApplication(null);
              setShowForm(true);
            }}
          >
            + Add application
          </button>
        )}
      </div>

      {success && (
        <div className="feedback feedback-success" role="status">
          <span>{success}</span>
          <button
            className="feedback-close"
            type="button"
            aria-label="Dismiss message"
            onClick={clearFeedback}
          >
            ×
          </button>
        </div>
      )}
      {error && (
        <ErrorMessage
          message={error}
          onRetry={canRetryLoad ? retryLoad : undefined}
        />
      )}

      {showForm && (
        <div className="panel form-panel">
          <ApplicationForm
            key={formApplication?._id || 'new'}
            application={formApplication}
            onCancel={closeForm}
            onSubmit={saveApplication}
          />
        </div>
      )}

      <Filters
        search={search}
        status={status}
        onSearchChange={setSearch}
        onStatusChange={changeStatus}
      />

      {loading ? (
        <Loader label="Loading applications..." />
      ) : error && canRetryLoad ? null : applications.length ? (
        <ApplicationList
          applications={applications}
          onEdit={startEdit}
          onDelete={setDeleteTarget}
        />
      ) : (
        <div className="panel">
          <EmptyState
            title={search || status ? 'No matching applications' : 'No applications yet'}
            message={
              search || status
                ? 'Try another search or clear the status filter.'
                : 'Add your first application and keep your job search on track.'
            }
            action={
              search || status ? (
                <button
                  className="button button-secondary"
                  type="button"
                  onClick={() => {
                    setSearch('');
                    changeStatus('');
                  }}
                >
                  Clear filters
                </button>
              ) : (
                <button
                  className="button button-primary"
                  type="button"
                  onClick={() => {
                    clearFeedback();
                    setShowForm(true);
                  }}
                >
                  Add application
                </button>
              )
            }
          />
        </div>
      )}

      <ConfirmDialog
        application={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
        deleting={deleting}
      />
    </section>
  );
}

export default ApplicationsPage;
