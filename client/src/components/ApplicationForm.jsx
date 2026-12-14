import { useState } from 'react';
import { getErrorMessage } from '../services/api';
import ErrorMessage from './ErrorMessage';

const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'];

function dateInputValue(value) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

function getInitialValues(application) {
  return {
    company: application?.company || '',
    role: application?.role || '',
    status: application?.status || 'Applied',
    location: application?.location || '',
    jobLink: application?.jobLink || '',
    appliedDate: dateInputValue(application?.appliedDate) || dateInputValue(new Date()),
    followUpDate: dateInputValue(application?.followUpDate),
    notes: application?.notes || '',
  };
}

function validate(values) {
  const errors = {};
  if (!values.company.trim()) errors.company = 'Company is required.';
  else if (values.company.trim().length > 100) {
    errors.company = 'Company cannot exceed 100 characters.';
  }
  if (!values.role.trim()) errors.role = 'Role is required.';
  if (values.jobLink.trim()) {
    try {
      const url = new URL(values.jobLink);
      if (!['http:', 'https:'].includes(url.protocol)) {
        errors.jobLink = 'Enter a valid http or https URL.';
      }
    } catch {
      errors.jobLink = 'Enter a valid http or https URL.';
    }
  }
  if (values.notes.length > 1000) {
    errors.notes = 'Notes cannot exceed 1000 characters.';
  }
  if (
    values.followUpDate &&
    values.appliedDate &&
    values.followUpDate < values.appliedDate
  ) {
    errors.followUpDate = 'Follow-up date cannot be before applied date.';
  }
  return errors;
}

function ApplicationForm({ application, onCancel, onSubmit }) {
  const [values, setValues] = useState(() => getInitialValues(application));
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: '' }));
    setSubmitError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      await onSubmit({
        ...values,
        company: values.company.trim(),
        role: values.role.trim(),
        location: values.location.trim(),
        jobLink: values.jobLink.trim(),
        notes: values.notes.trim(),
        appliedDate: values.appliedDate
          ? new Date(`${values.appliedDate}T00:00:00`).toISOString()
          : undefined,
        followUpDate: values.followUpDate
          ? new Date(`${values.followUpDate}T00:00:00`).toISOString()
          : undefined,
      });
    } catch (error) {
      setSubmitError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="application-form" onSubmit={handleSubmit} noValidate>
      <div className="form-heading">
        <div>
          <p className="eyebrow">{application ? 'UPDATE RECORD' : 'NEW RECORD'}</p>
          <h2>{application ? 'Edit application' : 'Add an application'}</h2>
        </div>
        {onCancel && (
          <button
            className="icon-button"
            type="button"
            onClick={onCancel}
            aria-label="Close form"
          >
            ×
          </button>
        )}
      </div>

      {submitError && <ErrorMessage message={submitError} />}
      <div className="form-grid">
        <label className="field">
          <span>Company <b>*</b></span>
          <input
            name="company"
            value={values.company}
            onChange={updateField}
            maxLength="100"
            required
            aria-invalid={Boolean(errors.company)}
          />
          {errors.company && <small className="field-error">{errors.company}</small>}
        </label>
        <label className="field">
          <span>Role <b>*</b></span>
          <input
            name="role"
            value={values.role}
            onChange={updateField}
            required
            aria-invalid={Boolean(errors.role)}
          />
          {errors.role && <small className="field-error">{errors.role}</small>}
        </label>
        <label className="field">
          <span>Status</span>
          <select name="status" value={values.status} onChange={updateField}>
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Location</span>
          <input name="location" value={values.location} onChange={updateField} />
        </label>
        <label className="field">
          <span>Job link</span>
          <input
            name="jobLink"
            type="url"
            value={values.jobLink}
            onChange={updateField}
            placeholder="https://example.com/job"
            aria-invalid={Boolean(errors.jobLink)}
          />
          {errors.jobLink && <small className="field-error">{errors.jobLink}</small>}
        </label>
        <label className="field">
          <span>Applied date</span>
          <input
            name="appliedDate"
            type="date"
            value={values.appliedDate}
            onChange={updateField}
          />
        </label>
        <label className="field">
          <span>Follow-up date</span>
          <input
            name="followUpDate"
            type="date"
            value={values.followUpDate}
            onChange={updateField}
            aria-invalid={Boolean(errors.followUpDate)}
          />
          {errors.followUpDate && (
            <small className="field-error">{errors.followUpDate}</small>
          )}
        </label>
        <label className="field field-wide">
          <span>Notes</span>
          <textarea
            name="notes"
            value={values.notes}
            onChange={updateField}
            rows="4"
            maxLength="1000"
            aria-invalid={Boolean(errors.notes)}
          />
          <div className="field-meta">
            {errors.notes && <small className="field-error">{errors.notes}</small>}
            <small>{values.notes.length}/1000</small>
          </div>
        </label>
      </div>
      <div className="form-actions">
        {onCancel && (
          <button
            className="button button-secondary"
            type="button"
            onClick={onCancel}
            disabled={submitting}
          >
            Cancel
          </button>
        )}
        <button className="button button-primary" type="submit" disabled={submitting}>
          {submitting ? 'Saving...' : application ? 'Save changes' : 'Add application'}
        </button>
      </div>
    </form>
  );
}

export default ApplicationForm;
