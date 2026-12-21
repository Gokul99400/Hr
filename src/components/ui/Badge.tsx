
import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

type BadgeVariant =
  | 'neutral'
  | 'violet'
  | 'cyan'
  | 'success'
  | 'warning'
  | 'danger';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  neutral:
    'bg-[#F0EDE8] text-[#777785] border-[#E5E1DB]',

  violet:
    'bg-[#FDEAE6] text-[#C84F3E] border-[#F6C9C0]',

  cyan:
    'bg-[#FDEAE6] text-[#C84F3E] border-[#F6C9C0]',

  success:
    'bg-emerald-50 text-emerald-700 border-emerald-200',

  warning:
    'bg-amber-50 text-amber-700 border-amber-200',

  danger:
    'bg-red-50 text-red-700 border-red-200',
};

export function Badge({
  children,
  variant = 'neutral',
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold',
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
