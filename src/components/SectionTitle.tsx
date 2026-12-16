import { cn } from '../lib/utils';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
  tone?: 'light' | 'dark';
}

export const SectionTitle = ({ title, subtitle, align = 'center', className, tone = 'light' }: SectionTitleProps) => {
  const light = tone === 'light';
  return (
    <div className={cn('mb-8 sm:mb-10', align === 'center' ? 'text-center' : 'text-left', className)}>
      <h2 className={cn('text-3xl sm:text-4xl font-extrabold tracking-tight', light ? 'text-navy-900' : 'text-white')}>
        {title}
      </h2>
      <div className={cn('mt-3 h-1 w-12 rounded-full bg-gold-500', align === 'center' ? 'mx-auto' : '')} />
      {subtitle && (
        <p className={cn('mt-4 text-base sm:text-lg leading-relaxed max-w-2xl', align === 'center' ? 'mx-auto' : '', light ? 'text-navy-600' : 'text-navy-100')}>
          {subtitle}
        </p>
      )}
    </div>
  );
};
