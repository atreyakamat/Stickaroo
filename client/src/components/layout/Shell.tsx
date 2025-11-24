import { Outlet, NavLink } from 'react-router-dom';
import { useAuthStore } from '../../store/auth.store';
import { motion } from 'framer-motion';

const navItems = [
  { to: '/workspace', label: 'Workspace' },
  { to: '/folders', label: 'Folders' },
  { to: '/settings', label: 'Settings' }
];

export const Shell = () => {
  const { logout } = useAuthStore();

  return (
    <div className="min-h-screen bg-[#050505] text-white flex">
      <aside className="w-64 border-r border-white/5 p-6 flex flex-col gap-6 backdrop-blur-lg bg-white/5">
        <div>
          <p className="text-xs uppercase tracking-[0.6em] text-white/50">Stickaroo</p>
          <p className="text-lg font-semibold">Luxury Workspace</p>
        </div>
        <nav className="space-y-3">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `block px-4 py-2 rounded-xl transition text-sm ${
                  isActive ? 'bg-white/10 shadow-lux-soft' : 'hover:bg-white/5'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button
          onClick={logout}
          className="mt-auto text-xs uppercase tracking-wide text-white/60 hover:text-white"
        >
          Sign Out
        </button>
      </aside>
      <motion.main
        className="flex-1 p-10 overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <Outlet />
      </motion.main>
    </div>
  );
};
