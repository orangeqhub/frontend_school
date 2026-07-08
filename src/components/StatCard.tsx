import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  variant?: 'default' | 'admin' | 'staff' | 'teacher' | 'student';
  className?: string;
}

const variantStyles = {
  default: 'bg-card',
  admin: 'bg-admin-muted border-admin/20',
  staff: 'bg-staff-muted border-staff/20',
  teacher: 'bg-teacher-muted border-teacher/20',
  student: 'bg-student-muted border-student/20',
};

const iconStyles = {
  default: 'bg-muted text-foreground',
  admin: 'bg-admin/10 text-admin',
  staff: 'bg-staff/10 text-staff',
  teacher: 'bg-teacher/10 text-teacher',
  student: 'bg-student/10 text-student',
};

export function StatCard({ title, value, icon: Icon, trend, variant = 'default', className }: StatCardProps) {
  return (
    <div className={cn(
      'rounded-lg border p-6 shadow-sm transition-all hover:shadow-md animate-fade-in',
      variantStyles[variant],
      className
    )}>
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold font-heading">{value}</p>
          {trend && (
            <p className={cn(
              'text-xs font-medium',
              trend.isPositive ? 'text-success' : 'text-destructive'
            )}>
              {trend.isPositive ? '+' : ''}{trend.value}% from last month
            </p>
          )}
        </div>
        <div className={cn('rounded-full p-3', iconStyles[variant])}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </div>
  );
}
