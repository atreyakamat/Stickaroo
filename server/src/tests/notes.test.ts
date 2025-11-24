import { api } from './setup.js';

const registerAndLogin = async () => {
  const email = `${Date.now()}@stickaroo.art`;
  await api()
    .post('/api/auth/register')
    .send({ username: 'maker', email, password: 'Password123!', confirmPassword: 'Password123!' });

  const { body } = await api().post('/api/auth/login').send({ email, password: 'Password123!' });
  return body.data.token as string;
};

describe('Notes routes', () => {
  it('creates and fetches notes', async () => {
    const token = await registerAndLogin();

    await api()
      .post('/api/notes')
      .set('Authorization', `Bearer ${token}`)
      .send({ content: 'First tactile note', color: '#fff' })
      .expect(201);

    const { body } = await api().get('/api/notes').set('Authorization', `Bearer ${token}`).expect(200);
    expect(body.data).toHaveLength(1);
  });
});
