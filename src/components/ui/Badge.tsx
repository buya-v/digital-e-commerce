import { cn } from '../../lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'success' | 'warning';
}

export const Badge = ({ children, className, variant = 'default' }: BadgeProps) => {
  const variants = {
    default: 'bg-primary/20 text-indigo-200 border-primary/20',
    success: 'bg-emerald-500/20 text-emerald-200 border-emerald-500/20',
    warning: 'bg-amber-500/20 text-amber-200 border-amber-500/20',
  };

  return (
    <span className={cn(
      'px-2 py-1 rounded-md text-xs font-mono font-medium border',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
};