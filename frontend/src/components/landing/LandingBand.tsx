import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface LandingBandSectionProps {
  title: string;
  description?: string;
  supportingComponent?: ReactNode;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function LandingBandSection({
  title,
  description,
  supportingComponent,
  variant = 'primary',
  className,
}: LandingBandSectionProps) {
  return (
    <section
      className={cn(
        'w-full py-8 md:py-12',
        variant === 'primary' && 'bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-600',
        variant === 'secondary' && 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-500',
        className
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 text-center md:text-left">
          <div className="flex flex-col gap-2">
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              {title}
            </h3>
            {description && (
              <p className="text-white/90 text-lg">
                {description}
              </p>
            )}
          </div>
          
          {supportingComponent && (
            <div className="flex-shrink-0">
              {supportingComponent}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

