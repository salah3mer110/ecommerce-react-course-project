import axios from 'axios'

export const baseURL = import.meta.env.VITE_API_URL || "http://localhost:3000/api/v1";
const axiosClient = axios.create({
  baseURL: baseURL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 10000, 
});

// Request Interceptor
// Admin endpoints (product CRUD, order status updates) are behind JWT auth,
// so every request needs the token attached. authSlice stores { user, token }
// under the "auth" localStorage key (see authSlice.js STORAGE_KEY) — NOT a
// bare "token" key — so we read it from there.
axiosClient.interceptors.request.use(
  (config) => {
    try {
      const raw = localStorage.getItem('auth');
      const token = raw ? JSON.parse(raw)?.token : null;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch {
      // malformed storage, just send the request unauthenticated
    }
    return config;
  },
  (error) => Promise.reject(error),
);

//  Response Interceptor
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const status = error.response.status;

      if (status === 401) {
        // Token missing/expired — clear it so AdminRoute/ProtectedRoute
        // send the user back to /login on next navigation.
        localStorage.removeItem('auth');
      }
    }

    return Promise.reject(error);
  },
);

export default axiosClient;