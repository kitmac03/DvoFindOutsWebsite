import { useState } from 'react';
import type { Place } from '../types';
import { VIBE_META, CATEGORY_META, BUDGET_META } from '../types';

interface PlaceCardProps {
  place: Place;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

const vibeColorClass = (color: string) => {
  if (color === 'sage') return 'bg-sage-muted text-sage-hover dark:bg-[#2a3a2b] dark:text-sage-light';
  if (color === 'blush') return 'bg-blush-light text-blush-hover dark:bg-[#3a2028] dark:text-blush';
  return 'bg-amber-light text-amber dark:bg-[#3a2a18] dark:text-amber';
};

export default function PlaceCard({ place, isFavorite, onToggleFavorite }: PlaceCardProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const cat = CATEGORY_META[place.category];
  const budget = BUDGET_META[place.budget];

  return (
    <article className="group relative bg-warm dark:bg-d-card rounded-2xl overflow-hidden polaroid-shadow hover:polaroid-shadow-hover transition-all duration-300 hover:-translate-y-1 border border-border dark:border-d-border flex flex-col">
      <div className="relative overflow-hidden bg-sage-muted dark:bg-d-surface aspect-[4/3]">
        <img
          src={place.image}
          alt={place.name}
          onLoad={() => setImgLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
        {!imgLoaded && (
          <div className="absolute inset-0 bg-sage-muted dark:bg-d-surface animate-pulse" />
        )}
        {place.editorsPick && (
          <div className="absolute top-3 left-3 bg-amber text-white text-xs font-bold px-2.5 py-1 rounded-full tracking-wide">
            ⭐ Editor&apos;s Pick
          </div>
        )}
        <button
          onClick={() => onToggleFavorite(place.id)}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-d-card/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:scale-110 transition-transform duration-200"
        >
          <span className={`text-base leading-none ${isFavorite ? 'text-blush' : 'text-muted'}`}>
            {isFavorite ? '♥' : '♡'}
          </span>
        </button>
      </div>

      <div className="p-4 flex flex-col gap-2 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display font-semibold text-lg leading-snug text-ink dark:text-d-text">
            {place.name}
          </h3>
          <span className="text-sm font-bold text-sage dark:text-sage-light shrink-0 mt-0.5">
            {budget.symbol}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm text-muted dark:text-d-muted">
          <span>{cat.icon} {cat.label}</span>
          <span className="text-border dark:text-d-border">·</span>
          <span className="text-xs">{place.hours}</span>
        </div>

        <p className="text-sm text-ink-light dark:text-d-muted line-clamp-2 leading-relaxed flex-1">
          {place.description}
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {place.vibes.map((v) => {
            const meta = VIBE_META[v];
            return (
              <span
                key={v}
                className={`text-xs px-2 py-0.5 rounded-full font-medium ${vibeColorClass(meta.color)}`}
              >
                {meta.icon} {meta.label}
              </span>
            );
          })}
        </div>
      </div>
    </article>
  );
}
