import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authApi } from '../lib/api/auth.api';

interface AuthState {
  token: string | null;
  profile: { username: string; email: string } | null;
  loading: boolean;
  login: (credentials: { email: string; password: string }) => Promise<void>;
  register: (payload: { username: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      profile: null,
      loading: false,
      login: async ({ email, password }) => {
        set({ loading: true });
        const { data } = await authApi.login({ email, password });
        set({ token: data.token, profile: data.user, loading: false });
      },
      register: async ({ username, email, password }) => {
        set({ loading: true });
        const { data } = await authApi.register({ username, email, password });
        set({ token: data.token, profile: data.user, loading: false });
      },
      logout: () => set({ token: null, profile: null })
    }),
    {
      name: 'stickaroo-auth'
    }
  )
);
