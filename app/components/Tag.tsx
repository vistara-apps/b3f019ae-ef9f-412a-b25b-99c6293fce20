'use client';

import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../utils/cn';

const tagVariants = cva(
  'inline-flex items-center rounded-full font-medium transition-colors',
  {
    variants: {
      variant: {
        genre: 'bg-primary/20 text-primary border border-primary/30',
        status: 'bg-accent/20 text-accent border border-accent/30',
        default: 'bg-surface/50 text-textSecondary border border-white/10',
      },
      size: {
        xs: 'px-2 py-0.5 text-xs',
        sm: 'px-2.5 py-1 text-xs',
        default: 'px-3 py-1.5 text-sm',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface TagProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof tagVariants> {}

export function Tag({ className, variant, size, ...props }: TagProps) {
  return (
    <span
      className={cn(tagVariants({ variant, size, className }))}
      {...props}
    />
  );
}
