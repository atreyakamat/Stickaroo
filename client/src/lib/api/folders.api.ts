import { apiClient } from './client';

export const foldersApi = {
  list: () => apiClient.get('/folders').then((res) => res.data),
  create: (payload: { name: string }) => apiClient.post('/folders', payload).then((res) => res.data),
  remove: (id: string) => apiClient.delete(`/folders/${id}`).then((res) => res.data)
};
