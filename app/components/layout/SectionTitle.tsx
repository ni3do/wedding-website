import { cn } from '@/app/lib/utils';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}

export default function SectionTitle({
  title,
  subtitle,
  centered = true,
  className,
}: SectionTitleProps) {
  return (
    <div className={cn(centered ? 'text-center' : '', 'mb-12', className)}>
      <h2 className="text-charcoal mb-4 font-serif text-4xl md:text-5xl lg:text-6xl">{title}</h2>
      {centered && <div className="bg-gold mx-auto mb-4 h-1 w-24"></div>}
      {subtitle && (
        <p className="text-charcoal/70 mx-auto max-w-2xl font-sans text-lg md:text-xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
