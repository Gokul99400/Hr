import { Loader2 } from 'lucide-react';
import { cn } from '../../utils/cn';

type SpinnerSize = 'sm' | 'md' | 'lg';

interface LoadingSpinnerProps {
  size?: SpinnerSize;
  label?: string;
  className?: string;
}

const sizeClasses: Record<SpinnerSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-9 w-9',
};

/**
 * Reusable loading indicator with optional accessible text label.
 */
export function LoadingSpinner({
  size = 'md',
  label,
  className,
}: LoadingSpinnerProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn('inline-flex items-center gap-2.5 text-slate-600', className)}
    >
      <Loader2
        className={cn('animate-spin text-violet-600', sizeClasses[size])}
        aria-hidden="true"
      />
      {label && <span className="text-sm font-medium">{label}</span>}
    </div>
  );
}
