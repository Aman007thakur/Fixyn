import axios from 'axios';

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/+$/, "");

const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  withCredentials: true,
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('fixyn_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Token invalid/expired — clear local session so the UI reflects reality.
      localStorage.removeItem('fixyn_token');
      localStorage.removeItem('fixyn_user');
    }
    return Promise.reject(error);
  }
);

export const getErrorMessage = (error) => {
  if (error?.code === 'ECONNABORTED' || error?.code === 'ETIMEDOUT') {
    return 'The request took too long. Please try again.';
  }

  if (!error?.response) {
    return 'Unable to connect to the server. Please check your connection and try again.';
  }

  const status = error.response.status;
  const message = error.response.data?.message;

  switch (status) {
    case 400:
      return message || 'Invalid request. Please check your details.';

    case 401:
      return message || 'Authentication required. Please log in.';

    case 403:
      return 'You do not have permission to perform this action.';

    case 404:
      return message || 'The requested resource was not found.';

    case 409:
      return message || 'This request conflicts with existing data.';

    case 429:
      return 'Too many requests. Please try again later.';

    default:
      if (status >= 500) {
        return 'Something went wrong on our server. Please try again later.';
      }

      return message || 'Something went wrong. Please try again.';
  }
};
export default api;
