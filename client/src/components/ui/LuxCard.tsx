import clsx from 'classnames';
import type { ReactNode } from 'react';

interface LuxCardProps {
  children: ReactNode;
  className?: string;
}

export const LuxCard = ({ children, className }: LuxCardProps) => (
  <div
    className={clsx(
      'rounded-3xl bg-gradient-to-br from-white/10 to-white/2 border border-white/10 backdrop-blur-2xl shadow-lux-soft overflow-hidden',
      className
    )}
  >
    <div className="p-6 space-y-4 paper-texture">{children}</div>
  </div>
);
