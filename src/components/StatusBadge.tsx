import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

type StatusType = 'active' | 'inactive' | 'present' | 'absent' | 'none' | 'paid' | 'pending' | 'overdue';

interface StatusBadgeProps {
  status: StatusType;
  className?: string;
}

const statusConfig: Record<StatusType, { label: string; className: string }> = {
  active: { label: 'Active', className: 'bg-success/10 text-success border-success/20 hover:bg-success/20' },
  inactive: { label: 'Inactive', className: 'bg-muted text-muted-foreground border-muted-foreground/20 hover:bg-muted' },
  present: { label: 'Present', className: 'bg-success/10 text-success border-success/20 hover:bg-success/20' },
  absent: { label: 'Absent', className: 'bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20' },
  none: { label: 'none', className: 'bg-warning/10 text-warning border-warning/20 hover:bg-warning/20' },
  paid: { label: 'Paid', className: 'bg-success/10 text-success border-success/20 hover:bg-success/20' },
  pending: { label: 'Pending', className: 'bg-warning/10 text-warning border-warning/20 hover:bg-warning/20' },
  overdue: { label: 'Overdue', className: 'bg-destructive/10 text-destructive border-destructive/20 hover:bg-destructive/20' },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = statusConfig[status];

  return (
    <Badge variant="outline" className={cn(config.className, className)}>
      {config.label}
    </Badge>
  );
}
