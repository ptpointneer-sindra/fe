import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL ?? 'https://api-sindra.okkyprojects.com/';
const FRONTEND_URL = import.meta.env.VITE_APP_URL ?? 'https://sindra.okkyprojects.com';

const serverClient = axios.create({
  baseURL,
  headers: { Accept: 'application/json' },
  withCredentials: true,
  withXSRFToken: true,
  timeout: 10000,
});

serverClient.interceptors.request.use((config) => {
  config.headers.Origin = FRONTEND_URL;
  config.headers.Referer = `${FRONTEND_URL}/`;
  return config;
});

const client = axios.create({
  baseURL,
  headers: { Accept: 'application/json' },
  withCredentials: true,
  withXSRFToken: true,
  timeout: 10000,
});

const publicClient = axios.create({
  headers: { Accept: 'application/json' },
  timeout: 10000,
});

// client.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       localStorage.removeItem('token');
//       window.location.href = '/auth/login';
//     }
//     return Promise.reject(error);
//   }
// );

export { client, serverClient, publicClient };
