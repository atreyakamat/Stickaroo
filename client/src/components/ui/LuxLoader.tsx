import { motion } from 'framer-motion';

interface Props {
  variant?: 'page' | 'inline';
}

export const LuxLoader = ({ variant = 'inline' }: Props) => (
  <div className={variant === 'page' ? 'min-h-screen flex items-center justify-center bg-[#050505]' : ''}>
    <motion.div
      className="w-16 h-16 rounded-[24px] border border-white/10 bg-white/5 backdrop-blur-xl"
      animate={{ rotate: 360 }}
      transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
    />
  </div>
);
