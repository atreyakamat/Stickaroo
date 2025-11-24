import { http, HttpResponse } from 'msw';

export const handlers = [
  http.get('/api/notes', () => HttpResponse.json({ data: [] })),
  http.post('/api/auth/login', () => HttpResponse.json({ data: { token: 'test', user: { username: 'lux', email: 'lux@example.com' } } }))
];
