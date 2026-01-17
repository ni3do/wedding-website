import { ReactNode } from 'react';
import { cn } from '@/app/lib/utils';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export default function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn('mx-auto max-w-7xl px-4 sm:px-6 md:px-12 lg:px-24', className)}>
      {children}
    </div>
  );
}
