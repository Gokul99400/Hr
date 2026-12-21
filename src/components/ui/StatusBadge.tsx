import { Badge } from './Badge';

export type StatusType =
  | 'shortlisted'
  | 'accepted'
  | 'completed'
  | 'active'
  | 'pending'
  | 'in_review'
  | 'assessment'
  | 'declined'
  | 'rejected'
  | 'closed'
  | 'ai_matched';

interface StatusBadgeProps {
  status: StatusType;
  label?: string;
  className?: string;
}

const statusConfig: Record<
  StatusType,
  { defaultLabel: string; variant: 'neutral' | 'violet' | 'cyan' | 'success' | 'warning' | 'danger' }
> = {
  shortlisted: { defaultLabel: 'Shortlisted', variant: 'success' },
  accepted: { defaultLabel: 'Accepted', variant: 'success' },
  completed: { defaultLabel: 'Completed', variant: 'success' },
  active: { defaultLabel: 'Active', variant: 'success' },
  pending: { defaultLabel: 'Pending Review', variant: 'warning' },
  in_review: { defaultLabel: 'In Review', variant: 'warning' },
  assessment: { defaultLabel: 'Assessment Sent', variant: 'violet' },
  ai_matched: { defaultLabel: 'AI Matched', variant: 'cyan' },
  declined: { defaultLabel: 'Declined', variant: 'danger' },
  rejected: { defaultLabel: 'Rejected', variant: 'danger' },
  closed: { defaultLabel: 'Closed', variant: 'neutral' },
};

/**
 * Semantic status pill built on top of Badge for consistent hiring lifecycle labels.
 */
export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const config = statusConfig[status];
  return (
    <Badge variant={config.variant} className={className}>
      {label ?? config.defaultLabel}
    </Badge>
  );
}
