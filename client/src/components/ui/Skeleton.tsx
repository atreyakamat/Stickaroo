import clsx from 'classnames';

export const Skeleton = ({ className }: { className?: string }) => (
  <div className={clsx('animate-pulse bg-white/10 rounded-2xl', className)} />
);
