function ConfirmDialog({ application, onCancel, onConfirm, deleting }) {
  if (!application) return null;

  return (
    <div className="dialog-backdrop">
      <section
        className="dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        aria-describedby="delete-description"
      >
        <h2 id="delete-title">Delete application?</h2>
        <p id="delete-description">
          This will permanently remove your {application.role} application at{' '}
          {application.company}.
        </p>
        <div className="dialog-actions">
          <button
            className="button button-secondary"
            type="button"
            onClick={onCancel}
            disabled={deleting}
          >
            Cancel
          </button>
          <button
            className="button button-danger"
            type="button"
            onClick={onConfirm}
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </button>
        </div>
      </section>
    </div>
  );
}

export default ConfirmDialog;
