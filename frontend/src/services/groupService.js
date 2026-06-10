import { groupApi } from './api';

export async function getDashboardOverview() {
  try {
    const response = await groupApi.get('dashboard/');

    console.log('Dashboard Response:', response);
    console.log('Dashboard Data:', response.data);

    return response.data;
  } catch (error) {
    console.error('Dashboard Error:', error);
    throw error;
  }
}

export async function getGroups() {
  try {
    const response = await groupApi.get('');
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function getGroupById(groupId) {
  try {
    const response = await groupApi.get(`${groupId}/`);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function createGroup(payload) {
  try {
    const response = await groupApi.post('', payload);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function updateGroup(groupId, payload) {
  try {
    const response = await groupApi.put(`${groupId}/`, payload);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function deleteGroup(groupId) {
  try {
    const response = await groupApi.delete(`${groupId}/`);
    return response.data;
  } catch (error) {
    throw error;
  }
}
