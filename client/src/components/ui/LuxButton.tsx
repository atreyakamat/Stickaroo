import { motion } from 'framer-motion';
import clsx from 'classnames';
import type { ReactNode } from 'react';
import type { HTMLMotionProps } from 'framer-motion';

interface LuxButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'ghost';
  children: ReactNode;
}

export const LuxButton = ({ children, variant = 'primary', className, ...props }: LuxButtonProps) => (
  <motion.button
    whileHover={{ y: -2, boxShadow: '0 20px 40px rgba(0,0,0,0.5)' }}
    whileTap={{ scale: 0.98 }}
    className={clsx(
      'relative px-6 py-3 rounded-2xl text-sm uppercase tracking-[0.3em] font-semibold transition border border-white/15',
      {
        'bg-white text-black shadow-lux-soft': variant === 'primary',
        'bg-transparent text-white hover:bg-white/5': variant === 'ghost'
      },
      className
    )}
    {...props}
  >
    <span className="mix-blend-difference">{children}</span>
  </motion.button>
);
