const mongoose = require('mongoose');

const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'];

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, 'Company is required'],
      trim: true,
      maxlength: [100, 'Company cannot exceed 100 characters'],
    },
    role: {
      type: String,
      required: [true, 'Role is required'],
      trim: true,
    },
    status: {
      type: String,
      enum: STATUSES,
      default: 'Applied',
    },
    location: {
      type: String,
      trim: true,
    },
    jobLink: {
      type: String,
      trim: true,
      validate: {
        validator(value) {
          if (!value) return true;

          try {
            const url = new URL(value);
            return url.protocol === 'http:' || url.protocol === 'https:';
          } catch {
            return false;
          }
        },
        message: 'Job link must be a valid URL',
      },
    },
    appliedDate: {
      type: Date,
      default: Date.now,
    },
    followUpDate: {
      type: Date,
      validate: {
        validator(value) {
          if (!value) return true;

          const appliedDate =
            this instanceof mongoose.Query
              ? this.get('appliedDate')
              : this.appliedDate;
          return !appliedDate || value >= new Date(appliedDate);
        },
        message: 'Follow-up date cannot be before applied date',
      },
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [1000, 'Notes cannot exceed 1000 characters'],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
module.exports.STATUSES = STATUSES;
