import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://myapp-production-2188.up.railway.app",

});


api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  console.log(token);

  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => Promise.reject(error));

export default api;
