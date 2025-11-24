import { apiClient } from './client';

export const notesApi = {
  list: (params?: Record<string, string | number | boolean>) =>
    apiClient.get('/notes', { params }).then((res) => res.data),
  create: (payload: any) => apiClient.post('/notes', payload).then((res) => res.data),
  update: (id: string, payload: any) => apiClient.put(`/notes/${id}`, payload).then((res) => res.data),
  remove: (id: string) => apiClient.delete(`/notes/${id}`).then((res) => res.data)
};
