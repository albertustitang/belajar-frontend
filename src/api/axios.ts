import axios from 'axios';

const API = axios.create({
  baseURL: 'https://api.albertustitandev.my.id',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

API.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      const refresh_token = localStorage.getItem('refresh_token');
      try {
        const res = await API.post('/auth/refresh', { refresh_token });
        localStorage.setItem('token', res.data.access_token);
        error.config.headers.Authorization = `Bearer ${res.data.access_token}`;
        return API(error.config);
      } catch {
        localStorage.removeItem('token');
        localStorage.removeItem('refresh_token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default API;