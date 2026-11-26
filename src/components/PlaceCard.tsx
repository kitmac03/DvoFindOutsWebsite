import { useState } from 'react';
import type { Place } from '../types';
import {CATEGORY_META, BUDGET_META } from '../types';

interface PlaceCardProps {
  place: Place;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

const vibeColorClass = (color: string) => {
  
  if (color === 'sage') {
    return 'bg-sage-muted text-sage-hover dark:bg-[#2a3a2b] dark:text-sage-light';
  }

  if (color === 'blush') {
    return 'bg-blush-light text-blush-hover dark:bg-[#3a2028] dark:text-blush';
  }

  return 'bg-amber-light text-amber dark:bg-[#3a2a18] dark:text-amber';
  
};


const getGoogleMapsUrl = (
  shopName: string,
  address?: string,
  branchName?: string
) => {
  const searchQuery = [
    shopName,
    branchName,
    address,
    'Davao City'
  ]
    .filter(Boolean)
    .join(', ');

  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(searchQuery)}`;
};

export default function PlaceCard({
  place,
  isFavorite,
  onToggleFavorite,
}: PlaceCardProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

  const cat = CATEGORY_META[place.category];
  const budget = BUDGET_META[place.budget];

  const hasBranches =
    Array.isArray(place.branches) && place.branches.length > 0;

  return (
    <>
      {/* =========================
          PLACE CARD
      ========================== */}
      <article
        onClick={() => setShowDetails(true)}
        className="group relative bg-warm dark:bg-d-card rounded-2xl overflow-hidden polaroid-shadow hover:polaroid-shadow-hover transition-all duration-300 hover:-translate-y-1 border border-border dark:border-d-border flex flex-col cursor-pointer"
      >
        {/* Image */}
        <div className="relative overflow-hidden bg-sage-muted dark:bg-d-surface aspect-[4/3]">
          <img
            src={place.image}
            alt={place.name}
            onLoad={() => setImgLoaded(true)}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {!imgLoaded && (
            <div className="absolute inset-0 bg-sage-muted dark:bg-d-surface animate-pulse" />
          )}

          {/* Editor's Pick */}
          {place.editorsPick && (
            <div className="absolute top-3 left-3 bg-amber text-white text-xs font-bold px-2.5 py-1 rounded-full tracking-wide">
              ⭐ Editor&apos;s Pick
            </div>
          )}

          {/* Favorite Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite(place.id);
            }}
            aria-label={
              isFavorite
                ? 'Remove from favorites'
                : 'Add to favorites'
            }
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-d-card/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:scale-110 transition-transform duration-200"
          >
            <span
              className={`text-base leading-none ${
                isFavorite ? 'text-blush' : 'text-muted'
              }`}
            >
              {isFavorite ? '♥' : '♡'}
            </span>
          </button>
        </div>

        {/* =========================
            CARD CONTENT
        ========================== */}
        <div className="p-4 flex flex-col gap-2 flex-1">

          {/* Name + Budget */}
<div className="flex items-start justify-between gap-2">
  <h3 className="font-display font-semibold text-lg leading-snug text-ink dark:text-d-text">
    {place.name}
  </h3>

  <span className="text-sm font-bold text-sage dark:text-sage-light shrink-0 mt-0.5">
    {BUDGET_META[place.budget].label}
  </span>
</div>

          {/* Category + Hours */}
          <div className="flex items-center gap-2 text-sm text-muted dark:text-d-muted">
            <span>
              {cat.icon} {cat.label}
            </span>

            <span className="text-border dark:text-d-border">
              ·
            </span>

            <span className="text-xs">
              {place.hours}
            </span>
          </div>

          {/* Description */}
          <p className="text-sm text-ink-light dark:text-d-muted line-clamp-2 leading-relaxed flex-1">
            {place.description}
          </p>

          

          {/* Click hint */}
          <div className="pt-2 mt-1 border-t border-border dark:border-d-border">
            <p className="text-xs text-sage dark:text-sage-light font-medium text-center">
              View details →
            </p>
          </div>
        </div>
      </article>

      {/* =========================
          DETAILS MODAL
      ========================== */}
      {showDetails && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => setShowDetails(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto bg-warm dark:bg-d-card rounded-2xl shadow-2xl border border-border dark:border-d-border"
          >
            {/* Close Button */}
            <button
              onClick={() => setShowDetails(false)}
              aria-label="Close details"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-white/90 dark:bg-d-surface/90 backdrop-blur-sm flex items-center justify-center shadow-sm hover:scale-105 transition-transform"
            >
              <span className="text-lg text-muted dark:text-d-muted">
                ×
              </span>
            </button>

            {/* Modal Image */}
            <div className="relative aspect-[16/9] overflow-hidden rounded-t-2xl bg-sage-muted dark:bg-d-surface">
              <img
                src={place.image}
                alt={place.name}
                className="w-full h-full object-cover"
              />

              {place.editorsPick && (
                <div className="absolute top-3 left-3 bg-amber text-white text-xs font-bold px-2.5 py-1 rounded-full tracking-wide">
                  ⭐ Editor&apos;s Pick
                </div>
              )}
            </div>

            {/* Modal Content */}
            <div className="p-5">

              {/* Title */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display font-semibold text-2xl text-ink dark:text-d-text">
                    {place.name}
                  </h2>

                  <p className="text-sm text-muted dark:text-d-muted mt-1">
                    {cat.icon} {cat.label}
                  </p>
                </div>

                <span className="text-sm font-bold text-sage dark:text-sage-light">
                  {budget.label}
                </span>
              </div>

              {/* Description */}
              <div className="mt-5">
                <h3 className="text-sm font-bold text-ink dark:text-d-text mb-1">
                  About
                </h3>

                <p className="text-sm leading-relaxed text-muted dark:text-d-muted">
                  {place.description}
                </p>
              </div>

              {/* Opening Hours */}
              <div className="mt-5 rounded-xl bg-sage-muted/50 dark:bg-d-surface p-4">
                <h3 className="text-sm font-bold text-ink dark:text-d-text">
                  🕐 Opening Hours
                </h3>

                <p className="text-sm text-muted dark:text-d-muted mt-1">
                  {place.hours}
                </p>
              </div>

              
{/* =========================
    LOCATION / BRANCHES
========================== */}

{(hasBranches || place.address) && (
  <div className="mt-5">

    <h3 className="text-sm font-bold text-ink dark:text-d-text mb-3">
      📍 {hasBranches ? 'Branches' : 'Location'}
    </h3>

    {/* Multiple Branches */}
    {hasBranches && (
      <div className="space-y-3">
        {place.branches!.map((branch) => (
          <div
            key={`${place.id}-${branch.name}`}
            className="rounded-xl border border-border dark:border-d-border bg-sage-muted/40 dark:bg-d-surface p-4"
          >
            <p className="text-sm font-semibold text-ink dark:text-d-text">
              {branch.name}
            </p>

            {/* Clickable Branch Address */}
            <a
              href={getGoogleMapsUrl(place.name, branch.address, branch.name)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-xs text-muted dark:text-d-muted mt-2 leading-relaxed hover:text-sage dark:hover:text-sage-light transition-colors cursor-pointer block"
            >
              📍 {branch.address}

              <span className="ml-1 text-sage dark:text-sage-light font-semibold">
                ↗ Open in Google Maps
              </span>
            </a>

            <p className="text-xs text-muted dark:text-d-muted mt-2">
              🕐 {branch.hours}
            </p>
          </div>
        ))}
      </div>
    )}

    {/* Single Location */}
    {!hasBranches && place.address && (
      <div className="rounded-xl border border-border dark:border-d-border bg-sage-muted/40 dark:bg-d-surface p-4">

        <p className="text-sm font-semibold text-ink dark:text-d-text">
          Main Location
        </p>

        {/* Clickable Single Address */}
        <a
          href={getGoogleMapsUrl(place.name, place.address)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="text-xs text-muted dark:text-d-muted mt-2 leading-relaxed hover:text-sage dark:hover:text-sage-light transition-colors cursor-pointer block"
        >
          📍 {place.address}

          <span className="ml-1 text-sage dark:text-sage-light font-semibold">
            ↗ Open in Google Maps
          </span>
        </a>

        <p className="text-xs text-muted dark:text-d-muted mt-2">
          🕐 {place.hours}
        </p>

      </div>
    )}

  </div>
)}


              {/* Close Button */}
              <button
                onClick={() => setShowDetails(false)}
                className="w-full mt-6 py-3 rounded-xl bg-sage text-white font-semibold hover:bg-sage-hover transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

