const Application = require('../models/Application');
const asyncHandler = require('../middleware/asyncHandler');
const { STATUSES } = require('../models/Application');

const getApplications = asyncHandler(async (req, res) => {
  const { status, search, sort = '-appliedDate' } = req.query;
  const filter = {};

  if (status) filter.status = status;
  if (typeof search === 'string' && search.trim()) {
    const escapedSearch = search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const pattern = new RegExp(escapedSearch, 'i');
    filter.$or = [{ company: pattern }, { role: pattern }];
  }

  const applications = await Application.find(filter).sort(sort);
  res.status(200).json({ success: true, data: applications });
});

const getApplicationStats = asyncHandler(async (req, res) => {
  const counts = await Application.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);
  const stats = Object.fromEntries(STATUSES.map((status) => [status, 0]));
  counts.forEach(({ _id, count }) => {
    stats[_id] = count;
  });

  res.status(200).json({ success: true, data: stats });
});

const getApplication = asyncHandler(async (req, res) => {
  const application = await Application.findById(req.params.id);
  if (!application) {
    const error = new Error('Application not found');
    error.statusCode = 404;
    throw error;
  }
  res.status(200).json({ success: true, data: application });
});

const createApplication = asyncHandler(async (req, res) => {
  const application = await Application.create(req.body);
  res.status(201).json({ success: true, data: application });
});

const updateApplication = asyncHandler(async (req, res) => {
  const application = await Application.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true, context: 'query' }
  );
  if (!application) {
    const error = new Error('Application not found');
    error.statusCode = 404;
    throw error;
  }
  res.status(200).json({ success: true, data: application });
});

const updateApplicationStatus = asyncHandler(async (req, res) => {
  const application = await Application.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true, runValidators: true }
  );
  if (!application) {
    const error = new Error('Application not found');
    error.statusCode = 404;
    throw error;
  }
  res.status(200).json({ success: true, data: application });
});

const deleteApplication = asyncHandler(async (req, res) => {
  const application = await Application.findByIdAndDelete(req.params.id);
  if (!application) {
    const error = new Error('Application not found');
    error.statusCode = 404;
    throw error;
  }
  res.status(200).json({ success: true, data: application });
});

module.exports = {
  createApplication,
  deleteApplication,
  getApplication,
  getApplicationStats,
  getApplications,
  updateApplication,
  updateApplicationStatus,
};
