import axios from 'axios';

export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: `${API_URL}/api`,
  withCredentials: true
});

export const assetUrl = (path) => {
  if (!path) return '';
  return path.startsWith('http') ? path : `${API_URL}${path}`;
};

export default api;
