import type { LucideIcon } from 'lucide-react';
import { Cloud, Globe, Monitor, Smartphone, Workflow } from 'lucide-react';
import type { Category } from '@/data/projects/types';

export const categoryIcon: Record<Category, LucideIcon> = {
  'ai-automation': Workflow,
  saas: Cloud,
  desktop: Monitor,
  mobile: Smartphone,
  web: Globe,
};
