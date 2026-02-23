import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      return Promise.reject(
        new Error('Network error. Please check your connection and try again.')
      );
    }
    if (error.code === 'ECONNABORTED') {
      return Promise.reject(
        new Error('Request timeout. Please try again.')
      );
    }
    if (error.response.status >= 500) {
      return Promise.reject(
        new Error('Server error. Please try again later.')
      );
    }
    if (error.response.status >= 400) {
      const message = error.response.data?.message || 'Request failed';
      return Promise.reject(new Error(message));
    }

    return Promise.reject(error);
  }
);

export default api;
