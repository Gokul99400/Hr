
import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../utils/cn';

type CardVariant = 'default' | 'elevated' | 'glass';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  variant?: CardVariant;
  hoverable?: boolean;
}

const variantClasses: Record<CardVariant, string> = {
  default:
    'bg-white border border-[#EAE6E0] shadow-[var(--shadow-card)]',

  elevated:
    'bg-white border border-[#EAE6E0] shadow-lg',

  glass:
    'yogyata-glass text-white shadow-lg',
};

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
        hoverable &&
          'hover:-translate-y-0.5 hover:shadow-[var(--shadow-card-hover)]',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
