import axios from 'axios';

const baseURL = (
  import.meta.env.VITE_API_URL || 'http://localhost:5000/api'
).replace(/\/$/, '');

const client = axios.create({ baseURL });

export const api = {
  async getApplications(params = {}, config = {}) {
    const response = await client.get('/applications', { params, ...config });
    return response.data.data;
  },
  async getApplication(id) {
    const response = await client.get(`/applications/${id}`);
    return response.data.data;
  },
  async createApplication(application) {
    const response = await client.post('/applications', application);
    return response.data.data;
  },
  async updateApplication(id, application) {
    const response = await client.put(`/applications/${id}`, application);
    return response.data.data;
  },
  async updateApplicationStatus(id, status) {
    const response = await client.patch(`/applications/${id}/status`, {
      status,
    });
    return response.data.data;
  },
  async deleteApplication(id) {
    const response = await client.delete(`/applications/${id}`);
    return response.data.data;
  },
  async getStats(config = {}) {
    const response = await client.get('/applications/stats', config);
    return response.data.data;
  },
};

export function getErrorMessage(error) {
  return (
    error.response?.data?.message ||
    error.message ||
    'Something went wrong. Please try again.'
  );
}
