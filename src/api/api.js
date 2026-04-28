import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Interceptor de respuestas: si la sesión expiró (401), redirigimos al login
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && !window.location.pathname.includes('/login')) {
      const isLoginRequest = err.config?.url?.includes('/auth/login');
      if (!isLoginRequest) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

/**
 * Helper para manejar respuestas paginadas del backend.
 * Soporta ambos formatos: { data: [...], pagination: {...} } y arrays directos.
 */
export const unwrapList = (responseData) => {
  if (responseData && Array.isArray(responseData.data)) {
    return { items: responseData.data, pagination: responseData.pagination || null };
  }
  if (Array.isArray(responseData)) {
    return { items: responseData, pagination: null };
  }
  return { items: [], pagination: null };
};

export default api;