import axios from 'axios';
import { API_AUTH_URL, API_GROUP_URL, API_BILL_URL, API_PAYMENT_URL } from '../utils/constants';

const createApiClient = (baseURL) => {
  const client = axios.create({
    baseURL,
    headers: {
      'Content-Type': 'application/json',
    },
  });

  client.interceptors.request.use((config) => {
    const token = localStorage.getItem('sb_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(error?.response ?? error),
  );

  return client;
};

export const authApi = createApiClient(API_AUTH_URL);
export const groupApi = createApiClient(API_GROUP_URL);
export const billApi = createApiClient(API_BILL_URL);
export const paymentApi = createApiClient(API_PAYMENT_URL);
