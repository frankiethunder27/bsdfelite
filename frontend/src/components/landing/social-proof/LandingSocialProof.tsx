import { cn } from '@/lib/utils';
import { Star } from 'lucide-react';

interface AvatarItem {
  imageSrc: string;
  name: string;
}

interface LandingSocialProofProps {
  showRating?: boolean;
  rating?: number;
  numberOfUsers?: number;
  avatarItems: AvatarItem[];
  className?: string;
}

export function LandingSocialProof({
  showRating = false,
  rating = 5,
  numberOfUsers,
  avatarItems,
  className,
}: LandingSocialProofProps) {
  return (
    <div className={cn('flex items-center gap-4', className)}>
      {/* Avatar Stack */}
      <div className="flex -space-x-3">
        {avatarItems.map((avatar, index) => (
          <div
            key={index}
            className="relative w-10 h-10 rounded-full border-2 border-white overflow-hidden shadow-md"
            style={{ zIndex: avatarItems.length - index }}
          >
            <img
              src={avatar.imageSrc}
              alt={avatar.name}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
        
        {/* Additional users count */}
        {numberOfUsers && numberOfUsers > avatarItems.length && (
          <div
            className="relative w-10 h-10 rounded-full border-2 border-white bg-slate-800 flex items-center justify-center shadow-md"
            style={{ zIndex: 0 }}
          >
            <span className="text-xs font-semibold text-white">
              +{numberOfUsers - avatarItems.length}
            </span>
          </div>
        )}
      </div>

      {/* Rating */}
      {showRating && (
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={index}
              className={cn(
                'w-4 h-4',
                index < Math.floor(rating)
                  ? 'text-yellow-400 fill-yellow-400'
                  : 'text-slate-400'
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}

