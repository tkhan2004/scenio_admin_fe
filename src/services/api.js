import axios from 'axios';

// ── Axios instance ─────────────────────────────────────────
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ── Request interceptor — attach admin JWT ─────────────────
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor — normalize + handle 401 ─────────
api.interceptors.response.use(
  (response) => {
    // Unwrap the standard { success, status, data } envelope
    return response.data?.data ?? response.data;
  },
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      // Force logout on token expiry
      localStorage.removeItem('admin_token');
      window.location.href = '/login';
    }

    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred';

    return Promise.reject(new Error(message));
  }
);

export default api;
