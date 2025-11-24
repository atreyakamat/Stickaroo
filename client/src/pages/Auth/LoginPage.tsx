import { useState } from 'react';
import { LuxButton } from '../../components/ui/LuxButton';
import { useAuthStore } from '../../store/auth.store';
import { Link, useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [form, setForm] = useState({ email: '', password: '' });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await login(form);
    navigate('/workspace');
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-[#030303] text-white">
      <div className="hidden md:block bg-gradient-to-br from-white/5 via-transparent to-black" />
      <div className="p-12 flex flex-col justify-center">
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">Stickaroo</p>
        <h1 className="text-4xl mt-6 font-light">Welcome back to tactile luxury.</h1>
        <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
          <div>
            <label className="text-xs uppercase tracking-[0.4em] text-white/50">Email</label>
            <input
              className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3"
              value={form.email}
              onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-[0.4em] text-white/50">Password</label>
            <input
              type="password"
              className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3"
              value={form.password}
              onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
            />
          </div>
          <LuxButton className="w-full justify-center">Login</LuxButton>
          <div className="text-sm flex justify-between text-white/60">
            <Link to="/register">Create Account</Link>
            <Link to="/forgot">Forgot password?</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
