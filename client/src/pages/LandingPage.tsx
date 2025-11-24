import { LuxButton } from '../components/ui/LuxButton';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useParallax } from '../hooks/useParallax';

const floatingNotes = Array.from({ length: 6 }).map((_, idx) => ({
  id: idx,
  delay: idx * 0.2,
  rotate: (idx - 3) * 2
}));

const LandingPage = () => {
  const offset = useParallax(30);
  return (
    <div className="min-h-screen bg-[#020202] text-white overflow-hidden relative">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background: 'radial-gradient(circle at top, rgba(255,255,255,0.1), transparent 70%)'
        }}
      />
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <p className="text-xs uppercase tracking-[0.6em] text-white/50">Stickaroo</p>
        <h1 className="mt-8 text-5xl md:text-7xl font-light tracking-tight text-white">
          Stickaroo — where every note becomes a luxury artifact.
        </h1>
        <p className="mt-10 text-lg text-white/70 max-w-2xl">
          A tactile skeuomorphic workspace with levitating notes, cinematic motion, and grain-textured depth. Crafted for those who demand elegance in every detail.
        </p>
        <div className="mt-12 flex gap-6">
          <Link to="/workspace">
            <LuxButton>Enter Workspace</LuxButton>
          </Link>
          <Link to="/register">
            <LuxButton variant="ghost">Create Account</LuxButton>
          </Link>
        </div>
      </div>
      <div className="absolute inset-0 pointer-events-none">
        {floatingNotes.map((note) => (
          <motion.div
            key={note.id}
            className="w-48 h-48 rounded-3xl bg-white/90 text-black p-6 shadow-lux-soft absolute"
            initial={{ y: 100, opacity: 0 }}
            animate={{
              y: [10, -10, 10],
              opacity: 0.85,
              rotate: note.rotate,
              x: offset.x * 0.3,
              translateY: offset.y * 0.3
            }}
            transition={{ repeat: Infinity, duration: 6, delay: note.delay }}
            style={{ top: `${20 + note.id * 10}%`, left: `${10 + note.id * 12}%` }}
          >
            <p className="text-sm font-semibold tracking-wide">Note {note.id + 1}</p>
            <p className="text-xs text-black/60 mt-4">Ultra tactile & responsive.</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
