import { cn } from '@/lib/utils';
import { ReactNode } from 'react';

interface LandingProductVideoFeatureProps {
  title: string;
  descriptionComponent?: ReactNode;
  description?: string;
  videoSrc: string;
  videoPosition?: 'left' | 'right';
  withBackground?: boolean;
  withBackgroundGlow?: boolean;
  variant?: 'primary' | 'secondary';
  backgroundGlowVariant?: 'primary' | 'secondary';
  className?: string;
}

export function LandingProductVideoFeature({
  title,
  descriptionComponent,
  description,
  videoSrc,
  videoPosition = 'right',
  withBackground = false,
  withBackgroundGlow = false,
  variant = 'primary',
  backgroundGlowVariant = 'primary',
  className,
}: LandingProductVideoFeatureProps) {
  const isVideoRight = videoPosition === 'right';

  return (
    <section
      className={cn(
        'relative w-full overflow-hidden py-16 md:py-24 lg:py-32',
        withBackground && variant === 'primary' && 'bg-slate-950',
        withBackground && variant === 'secondary' && 'bg-slate-900',
        className
      )}
    >
      {/* Background Glow */}
      {withBackgroundGlow && (
        <div
          className={cn(
            'absolute inset-0 overflow-hidden pointer-events-none',
            backgroundGlowVariant === 'primary' && 'opacity-30',
            backgroundGlowVariant === 'secondary' && 'opacity-20'
          )}
        >
          <div
            className={cn(
              'absolute -top-1/2 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full blur-3xl',
              backgroundGlowVariant === 'primary' && 'bg-gradient-to-br from-violet-600 to-indigo-600',
              backgroundGlowVariant === 'secondary' && 'bg-gradient-to-br from-amber-500 to-orange-600'
            )}
          />
        </div>
      )}

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div
          className={cn(
            'grid gap-8 lg:gap-16 items-center',
            isVideoRight ? 'lg:grid-cols-[1fr_1.2fr]' : 'lg:grid-cols-[1.2fr_1fr]'
          )}
        >
          {/* Content */}
          <div
            className={cn(
              'flex flex-col gap-6',
              !isVideoRight && 'lg:order-2'
            )}
          >
            <h2
              className={cn(
                'text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight',
                variant === 'primary' && 'text-white',
                variant === 'secondary' && 'text-white'
              )}
            >
              {title}
            </h2>
            
            {descriptionComponent ? (
              <div
                className={cn(
                  'text-lg leading-relaxed',
                  variant === 'primary' && 'text-slate-300',
                  variant === 'secondary' && 'text-slate-300'
                )}
              >
                {descriptionComponent}
              </div>
            ) : description ? (
              <p
                className={cn(
                  'text-lg leading-relaxed',
                  variant === 'primary' && 'text-slate-300',
                  variant === 'secondary' && 'text-slate-300'
                )}
              >
                {description}
              </p>
            ) : null}
          </div>

          {/* Video */}
          <div
            className={cn(
              'relative rounded-2xl overflow-hidden shadow-2xl',
              !isVideoRight && 'lg:order-1'
            )}
          >
            <div className="aspect-video bg-slate-800">
              <video
                src={videoSrc}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Video overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}

