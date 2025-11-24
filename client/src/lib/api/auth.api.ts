import { apiClient } from './client';

export const authApi = {
  register: (payload: { username: string; email: string; password: string }) =>
    apiClient.post('/auth/register', { ...payload, confirmPassword: payload.password }).then((res) => res.data),
  login: (payload: { email: string; password: string }) =>
    apiClient.post('/auth/login', payload).then((res) => res.data),
  me: () => apiClient.get('/auth/me').then((res) => res.data)
};
