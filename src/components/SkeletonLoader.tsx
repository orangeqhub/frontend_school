import { cn } from '@/lib/utils';

interface SkeletonLoaderProps {
  className?: string;
  variant?: 'card' | 'table' | 'text' | 'avatar';
  count?: number;
}

export function SkeletonLoader({ className, variant = 'text', count = 1 }: SkeletonLoaderProps) {
  const items = Array.from({ length: count }, (_, i) => i);

  if (variant === 'card') {
    return (
      <div className={cn('space-y-4', className)}>
        {items.map((i) => (
          <div key={i} className="rounded-lg border bg-card p-6 animate-pulse-soft">
            <div className="flex items-center justify-between">
              <div className="space-y-2">
                <div className="h-4 w-24 rounded bg-muted" />
                <div className="h-8 w-32 rounded bg-muted" />
              </div>
              <div className="h-12 w-12 rounded-full bg-muted" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'table') {
    return (
      <div className={cn('rounded-lg border bg-card overflow-hidden', className)}>
        <div className="border-b bg-muted/50 p-4">
          <div className="flex gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-4 w-24 rounded bg-muted animate-pulse-soft" />
            ))}
          </div>
        </div>
        {items.map((i) => (
          <div key={i} className="border-b p-4 last:border-b-0">
            <div className="flex gap-4">
              {[1, 2, 3, 4].map((j) => (
                <div key={j} className="h-4 w-24 rounded bg-muted animate-pulse-soft" />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (variant === 'avatar') {
    return (
      <div className={cn('flex items-center gap-3', className)}>
        <div className="h-10 w-10 rounded-full bg-muted animate-pulse-soft" />
        <div className="space-y-2">
          <div className="h-4 w-24 rounded bg-muted animate-pulse-soft" />
          <div className="h-3 w-32 rounded bg-muted animate-pulse-soft" />
        </div>
      </div>
    );
  }

  return (
    <div className={cn('space-y-2', className)}>
      {items.map((i) => (
        <div key={i} className="h-4 rounded bg-muted animate-pulse-soft" style={{ width: `${Math.random() * 40 + 60}%` }} />
      ))}
    </div>
  );
}
