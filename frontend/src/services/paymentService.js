import { paymentApi } from './api';

export async function getPayments() {
  try {
    const response = await paymentApi.get('');
    return response.data;
  } catch (error) {
    throw error;
  }
}

export async function updatePaymentStatus(paymentId, status) {
  try {
    const response = await paymentApi.put(`${paymentId}/status`, { status });
    return response.data;
  } catch (error) {
    throw error;
  }
}
