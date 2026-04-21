import axios from 'axios';

const api = axios.create({
  baseURL: 'https://localhost:7298/api',
});

export async function getParkingItems() {
  const response = await api.get('/ParkingItems');
  return response.data;
}

export async function createParkingItem(payload) {
  const response = await api.post('/ParkingItems', payload);
  return response.data;
}

export async function updateParkingItem(id, payload) {
  const response = await api.put(`/ParkingItems/${id}`, payload);
  return response.data;
}

export async function deleteParkingItem(id) {
  await api.delete(`/ParkingItems/${id}`);
}
