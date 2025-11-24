import { api } from './setup.js';

describe('Auth routes', () => {
  it('registers + logs in user', async () => {
    const email = 'luxury@stickaroo.art';
    await api()
      .post('/api/auth/register')
      .send({ username: 'lux', email, password: 'Password123!', confirmPassword: 'Password123!' })
      .expect(201);

    const loginResponse = await api()
      .post('/api/auth/login')
      .send({ email, password: 'Password123!' })
      .expect(200);

    expect(loginResponse.body.data.token).toBeDefined();
  });
});
