require('dotenv').config();

const mongoose = require('mongoose');
const request = require('supertest');
const app = require('../src/app');
const connectDB = require('../src/config/db');
const Application = require('../src/models/Application');

const validApplication = {
  company: 'Acme Inc.',
  role: 'Software Engineer',
};

beforeAll(async () => {
  const testUri = process.env.TEST_MONGO_URI;
  if (!testUri) {
    throw new Error('TEST_MONGO_URI must be set to run server tests');
  }
  if (testUri === process.env.MONGO_URI) {
    throw new Error('TEST_MONGO_URI must not match MONGO_URI');
  }

  await connectDB(testUri);
});

beforeEach(async () => {
  await Application.deleteMany({});
});

afterAll(async () => {
  if (mongoose.connection.readyState === 1) {
    await Application.deleteMany({});
    await mongoose.disconnect();
  }
});

describe('application API', () => {
  test('creates a valid application with status 201', async () => {
    const response = await request(app)
      .post('/api/applications')
      .send(validApplication);

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.company).toBe(validApplication.company);
    expect(response.body.data.status).toBe('Applied');
  });

  test('rejects a missing company with status 400', async () => {
    const response = await request(app)
      .post('/api/applications')
      .send({ role: validApplication.role });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.errors.company).toBeDefined();
  });

  test('rejects an invalid status with status 400', async () => {
    const response = await request(app)
      .post('/api/applications')
      .send({ ...validApplication, status: 'In Progress' });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.errors.status).toBeDefined();
  });

  test('rejects a malformed application ID with status 400', async () => {
    const response = await request(app).get('/api/applications/not-an-id');

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  test('returns 404 for a valid but non-existent application ID', async () => {
    const response = await request(app).get(
      '/api/applications/507f1f77bcf86cd799439011'
    );

    expect(response.status).toBe(404);
    expect(response.body.success).toBe(false);
  });

  test('persists a status update', async () => {
    const application = await Application.create(validApplication);

    const response = await request(app)
      .patch(`/api/applications/${application.id}/status`)
      .send({ status: 'Interview' });
    const savedApplication = await Application.findById(application.id);

    expect(response.status).toBe(200);
    expect(response.body.data.status).toBe('Interview');
    expect(savedApplication.status).toBe('Interview');
  });

  test('deletes an application', async () => {
    const application = await Application.create(validApplication);

    const response = await request(app).delete(
      `/api/applications/${application.id}`
    );
    const deletedApplication = await Application.findById(application.id);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(deletedApplication).toBeNull();
  });

  test('returns counts for every status', async () => {
    await Application.create([
      { ...validApplication, status: 'Wishlist' },
      { ...validApplication, company: 'Northwind', status: 'Applied' },
      { ...validApplication, company: 'Contoso', status: 'Applied' },
      { ...validApplication, company: 'Fabrikam', status: 'Offer' },
    ]);

    const response = await request(app).get('/api/applications/stats');

    expect(response.status).toBe(200);
    expect(response.body.data).toEqual({
      Wishlist: 1,
      Applied: 2,
      Interview: 0,
      Offer: 1,
      Rejected: 0,
    });
  });
});
