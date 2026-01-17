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
    <div className={cn(centered ? 'text-center' : '', 'mb-8 md:mb-12', className)}>
      <h2 className="text-charcoal mb-3 font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {centered && <div className="bg-gold mx-auto mb-3 h-0.5 w-16 md:h-1 md:w-20"></div>}
      {subtitle && (
        <p className="text-charcoal/70 mx-auto max-w-2xl font-sans text-base md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
