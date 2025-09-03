'use client';

import { cn } from '../utils/cn';

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
}

export function Progress({ className, value = 0, ...props }: ProgressProps) {
  return (
    <div
      className={cn(
        'relative w-full overflow-hidden rounded-full bg-surface/50',
        className
      )}
      {...props}
    >
      <div
        className="h-full w-full flex-1 bg-gradient-to-r from-primary to-accent transition-all"
        style={{ transform: `translateX(-${100 - value}%)` }}
      />
    </div>
  );
}
