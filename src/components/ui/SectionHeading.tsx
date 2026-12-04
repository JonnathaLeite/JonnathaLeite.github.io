import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  id?: string;
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal className={cn('max-w-3xl', className)}>
      <p className="text-subtle mb-4 flex items-center gap-3 font-mono text-xs tracking-widest uppercase">
        <span className="text-accent">{index}</span>
        <span aria-hidden className="bg-line h-px w-8" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
      {subtitle && <p className="text-muted mt-5 text-base text-pretty sm:text-lg">{subtitle}</p>}
    </Reveal>
  );
}
