const mongoose = require('mongoose');
const { STATUSES } = require('../models/Application');

function createValidationError(message, errors) {
  const error = new Error(message);
  error.statusCode = 400;
  error.errors = errors;
  return error;
}

function validateApplication(req, res, next) {
  const body = req.body;

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return next(createValidationError('A valid application body is required'));
  }

  const errors = {};
  const requiredFields = ['company', 'role'];

  requiredFields.forEach((field) => {
    if (typeof body[field] !== 'string' || !body[field].trim()) {
      errors[field] = `${field === 'company' ? 'Company' : 'Role'} is required`;
    }
  });

  if (typeof body.company === 'string' && body.company.trim().length > 100) {
    errors.company = 'Company cannot exceed 100 characters';
  }

  if (body.status !== undefined && !STATUSES.includes(body.status)) {
    errors.status = `Status must be one of: ${STATUSES.join(', ')}`;
  }

  if (body.jobLink) {
    try {
      const url = new URL(body.jobLink);
      if (!['http:', 'https:'].includes(url.protocol)) {
        errors.jobLink = 'Job link must be a valid URL';
      }
    } catch {
      errors.jobLink = 'Job link must be a valid URL';
    }
  }

  ['appliedDate', 'followUpDate'].forEach((field) => {
    if (
      body[field] !== undefined &&
      Number.isNaN(new Date(body[field]).getTime())
    ) {
      errors[field] = `${field} must be a valid date`;
    }
  });

  if (body.notes !== undefined && String(body.notes).length > 1000) {
    errors.notes = 'Notes cannot exceed 1000 characters';
  }

  if (
    body.followUpDate !== undefined &&
    body.appliedDate !== undefined &&
    !errors.followUpDate &&
    !errors.appliedDate &&
    new Date(body.followUpDate) < new Date(body.appliedDate)
  ) {
    errors.followUpDate = 'Follow-up date cannot be before applied date';
  }

  if (Object.keys(errors).length) {
    return next(createValidationError('Validation failed', errors));
  }

  next();
}

function validateStatus(req, res, next) {
  const { status } = req.body || {};
  if (!STATUSES.includes(status)) {
    return next(
      createValidationError('Validation failed', {
        status: `Status must be one of: ${STATUSES.join(', ')}`,
      })
    );
  }
  next();
}

function validateId(req, res, next) {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return next(createValidationError('Invalid application ID'));
  }
  next();
}

function validateListQuery(req, res, next) {
  const { status, sort } = req.query;

  if (status && !STATUSES.includes(status)) {
    return next(
      createValidationError('Validation failed', {
        status: `Status must be one of: ${STATUSES.join(', ')}`,
      })
    );
  }

  const allowedSorts = [
    'appliedDate',
    '-appliedDate',
    'followUpDate',
    '-followUpDate',
    'company',
    '-company',
    'role',
    '-role',
    'createdAt',
    '-createdAt',
  ];
  if (sort && !allowedSorts.includes(sort)) {
    return next(
      createValidationError('Validation failed', {
        sort: `Sort must be one of: ${allowedSorts.join(', ')}`,
      })
    );
  }

  next();
}

module.exports = {
  validateApplication,
  validateId,
  validateListQuery,
  validateStatus,
};
