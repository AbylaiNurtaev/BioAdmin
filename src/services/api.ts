import axios from 'axios';

const BASE_URL = 'http://localhost:3000';
// const BASE_URL = 'https://honied-beulah-journalistically.ngrok-free.dev';

const metricsApiClient = axios.create({
  baseURL: `${BASE_URL}/admin/metrics`,
  headers: {
    'Content-Type': 'application/json',
  },
});

const promoCodeApi = axios.create({
  baseURL: `${BASE_URL}/admin/promo-codes`,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const metricsApi = {
  getAllMetrics: async () => {
    const response = await metricsApiClient.get('');
    return response.data;
  },

  getTotalUsers: async () => {
    const response = await metricsApiClient.get('/total-users');
    return response.data;
  },

  getNotificationSubscribers: async () => {
    const response = await metricsApiClient.get('/notification-subscribers');
    return response.data;
  },

  getTodayScans: async () => {
    const response = await metricsApiClient.get('/today-scans');
    return response.data;
  },

  getLanguageDistribution: async () => {
    const response = await metricsApiClient.get('/language-distribution');
    return response.data;
  },

  getNewUsersToday: async () => {
    const response = await metricsApiClient.get('/new-users-today');
    return response.data;
  },

  getRetentionDay2: async () => {
    const response = await metricsApiClient.get('/retention/day2');
    return response.data;
  },

  getRetentionDay7: async () => {
    const response = await metricsApiClient.get('/retention/day7');
    return response.data;
  },

  getAvgScansPerUser: async () => {
    const response = await metricsApiClient.get('/avg-scans-per-user');
    return response.data;
  },

  getUsersWith5PlusScans: async () => {
    const response = await metricsApiClient.get('/users-with-5-plus-scans');
    return response.data;
  },
};

export const promoCodeApiService = {
  getAll: async () => {
    const response = await promoCodeApi.get('');
    return response.data;
  },

  getUnused: async () => {
    const response = await promoCodeApi.get('/unused');
    return response.data;
  },

  getById: async (id: string) => {
    const response = await promoCodeApi.get(`/${id}`);
    return response.data;
  },

  create: async (data: { code: string; isActive?: boolean }) => {
    const response = await promoCodeApi.post('', data);
    return response.data;
  },

  delete: async (id: string) => {
    const response = await promoCodeApi.delete(`/${id}`);
    return response.data;
  },

  toggle: async (id: string) => {
    const response = await promoCodeApi.patch(`/${id}/toggle`);
    return response.data;
  },
};

export default metricsApiClient;
