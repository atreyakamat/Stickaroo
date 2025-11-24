import { useState } from 'react';
import { LuxButton } from '../../components/ui/LuxButton';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#030303] text-white">
      <form className="space-y-6" onSubmit={handleSubmit}>
        <p className="text-xs uppercase tracking-[0.4em] text-white/40">Recovery</p>
        <h1 className="text-3xl font-light">We'll send a restoration link.</h1>
        <input
          className="w-full rounded-2xl bg-white/5 border border-white/10 px-4 py-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <LuxButton className="w-full justify-center">Send Link</LuxButton>
        {submitted && <p className="text-sm text-white/60">Check your inbox.</p>}
      </form>
    </div>
  );
};

export default ForgotPasswordPage;
