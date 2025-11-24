import { useState } from 'react';
import { LuxButton } from '../../components/ui/LuxButton';
import { useAuthStore } from '../../store/auth.store';
import { useNavigate } from 'react-router-dom';

const RegisterPage = () => {
  const navigate = useNavigate();
  const { register } = useAuthStore();
  const [form, setForm] = useState({ username: '', email: '', password: '' });

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    await register(form);
    navigate('/workspace');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#030303] text-white">
      <form className="w-full max-w-md space-y-6" onSubmit={handleSubmit}>
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">Stickaroo</p>
        <h1 className="text-3xl font-light">Craft your atelier identity.</h1>
        {['username', 'email', 'password'].map((field) => (
          <div key={field}>
            <label className="text-xs uppercase tracking-[0.4em] text-white/50">{field}</label>
            <input
              type={field === 'password' ? 'password' : 'text'}
              className="mt-2 w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3"
              value={(form as any)[field]}
              onChange={(e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))}
            />
          </div>
        ))}
        <LuxButton className="w-full justify-center">Register</LuxButton>
      </form>
    </div>
  );
};

export default RegisterPage;
