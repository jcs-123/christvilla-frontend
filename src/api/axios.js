import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: `${API_BASE}/api`,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('christvilla_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response && err.response.status === 401) {
      if (
        window.location.pathname.startsWith('/admin') &&
        window.location.pathname !== '/admin/login'
      ) {
        localStorage.removeItem('christvilla_admin_token');
        localStorage.removeItem('christvilla_admin_user');
        window.location.href = '/admin/login';
      }
    }
    return Promise.reject(err);
  }
);

export const getUploadUrl = (folder, filename) => {
  if (!filename) return '/img/IMG_6381.JPG';
  if (filename.startsWith('http://') || filename.startsWith('https://')) {
    return filename;
  }
  return `${API_BASE}/uploads/${folder}/${encodeURIComponent(filename)}`;
};

export default api;
