import { cn } from '@/lib/utils';
import { CheckCircle } from 'lucide-react';

interface KeyPoint {
  title: string;
  description: string;
}

interface LandingProductFeatureKeyPointsProps {
  keyPoints: KeyPoint[];
  variant?: 'primary' | 'secondary';
  className?: string;
}

export function LandingProductFeatureKeyPoints({
  keyPoints,
  variant = 'primary',
  className,
}: LandingProductFeatureKeyPointsProps) {
  return (
    <div className={cn('mt-8 space-y-6', className)}>
      {keyPoints.map((point, index) => (
        <div key={index} className="flex gap-4">
          <div className="flex-shrink-0 mt-1">
            <CheckCircle
              className={cn(
                'w-6 h-6',
                variant === 'primary' && 'text-violet-400',
                variant === 'secondary' && 'text-amber-400'
              )}
            />
          </div>
          <div>
            <h3
              className={cn(
                'font-semibold text-lg',
                variant === 'primary' && 'text-white',
                variant === 'secondary' && 'text-white'
              )}
            >
              {point.title}
            </h3>
            <p
              className={cn(
                'mt-1 text-base',
                variant === 'primary' && 'text-slate-400',
                variant === 'secondary' && 'text-slate-400'
              )}
            >
              {point.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

