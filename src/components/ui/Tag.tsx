import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        'border-line bg-surface-2/60 text-muted inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[11px]',
        className,
      )}
    >
      {children}
    </span>
  );
}
