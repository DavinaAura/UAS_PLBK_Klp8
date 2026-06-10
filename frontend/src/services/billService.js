import { billApi } from './api';

export async function getBills(groupId) {
  try {
    const response = await billApi.get('', {
      params: groupId ? { group_id: groupId } : {},
    });
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function getBillSummary(billId) {
  try {
    const response = await billApi.get(`${billId}/summary`);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function getBillById(billId) {
  try {
    const response = await billApi.get(`${billId}/`);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function createBill(payload) {
  try {
    const response = await billApi.post('', payload);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function updateBill(billId, payload) {
  try {
    const response = await billApi.put(`${billId}/`, payload);
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function deleteBill(billId) {
  try {
    const response = await billApi.delete(`${billId}/`);
    return response.data;
  } catch (error) {
    throw error;
  }
}
