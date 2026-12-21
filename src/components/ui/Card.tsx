import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

type CardVariant = 'default' | 'elevated' | 'glass';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: CardVariant;
  hoverable?: boolean;
}

const variantClasses: Record<CardVariant, string> = {
  default: 'bg-white border border-slate-200 shadow-[var(--shadow-card)]',
  elevated: 'bg-white border border-slate-200/80 shadow-md',
  glass: 'yogyata-glass text-white shadow-lg',
};

/**
 * Reusable Card container for clean dashboard panels and selective glass highlights.
 */
export function Card({
  children,
  variant = 'default',
  hoverable = false,
  className,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl p-6 transition-all duration-200',
        variantClasses[variant],
        hoverable && 'hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
