import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'inverse';

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-all duration-200 select-none disabled:pointer-events-none disabled:opacity-50';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-fg text-bg hover:opacity-85 active:scale-[0.98]',
  secondary:
    'border border-line bg-surface text-fg hover:border-fg/30 hover:bg-surface-2 active:scale-[0.98]',
  ghost: 'text-muted hover:bg-surface-2 hover:text-fg',
  inverse: 'bg-bg text-fg hover:opacity-90 active:scale-[0.98]',
};

const sizes = {
  md: 'h-11 px-5',
  sm: 'h-9 px-4',
  icon: 'size-9',
} as const;

export function buttonClasses(
  variant: ButtonVariant = 'primary',
  size: keyof typeof sizes = 'md',
  className?: string,
): string {
  return cn(base, variants[variant], sizes[size], className);
}
