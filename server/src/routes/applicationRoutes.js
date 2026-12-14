const express = require('express');
const applicationController = require('../controllers/applicationController');
const {
  validateApplication,
  validateId,
  validateListQuery,
  validateStatus,
} = require('../middleware/validate');

const router = express.Router();

router
  .route('/')
  .get(validateListQuery, applicationController.getApplications)
  .post(validateApplication, applicationController.createApplication);

router.get('/stats', applicationController.getApplicationStats);

router
  .route('/:id')
  .all(validateId)
  .get(applicationController.getApplication)
  .put(validateApplication, applicationController.updateApplication)
  .delete(applicationController.deleteApplication);

router.patch(
  '/:id/status',
  validateId,
  validateStatus,
  applicationController.updateApplicationStatus
);

module.exports = router;
