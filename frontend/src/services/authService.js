import { authApi } from './api';

export async function login(credentials) {
  try {
    const response = await authApi.post('login/', credentials);
    const data = response.data;
    if (data.access) {
      localStorage.setItem('sb_token', data.access);
    }
    return data;
  } catch (error) {
    throw error;
  }
}

export async function register(credentials) {
  try {
    const response = await authApi.post('register/', credentials);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function getProfile() {
  try {
    const response = await authApi.get('profile/');
    return response.data;
  } catch (error) {
    throw error;
  }
}
