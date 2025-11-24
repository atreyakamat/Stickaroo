import axios from 'axios';
import { useAuthStore } from '../../store/auth.store';

const baseURL = import.meta.env.VITE_API_URL ?? '/api';

export const apiClient = axios.create({
  baseURL,
  withCredentials: true
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

let isRefreshing = false;

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry && useAuthStore.getState().token) {
      if (!isRefreshing) {
        isRefreshing = true;
        try {
          const refreshed = await apiClient.post('/auth/refresh');
          useAuthStore.setState({ token: refreshed.data?.data?.token });
        } catch {
          useAuthStore.getState().logout();
        } finally {
          isRefreshing = false;
        }
      }
      originalRequest._retry = true;
      return apiClient(originalRequest);
    }
    if (error.response?.status === 401) {
      useAuthStore.getState().logout();
    }
    return Promise.reject(error);
  }
);
