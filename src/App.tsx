import { useState, useEffect, useMemo } from 'react';
import type { Category, Budget, VibeTag, Page, Place } from './types';
import { CATEGORY_META, BUDGET_META, VIBE_META } from './types';
import { PLACES } from './data';
import PlaceCard from './components/PlaceCard';
import FiltersBar from './components/FiltersBar';

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar({
  page,
  onPage,
  dark,
  onDarkToggle,
  favCount,
}: {
  page: Page;
  onPage: (p: Page) => void;
  dark: boolean;
  onDarkToggle: () => void;
  favCount: number;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const el = document.getElementById('scroll-root');
    if (!el) return;
    const handler = () => setScrolled(el.scrollTop > 10);
    el.addEventListener('scroll', handler);
    return () => el.removeEventListener('scroll', handler);
  }, []);

  const navLinks: { id: Page; label: string; icon: string }[] = [
    { id: 'home', label: 'Home', icon: '🏠' },
    { id: 'matcha', label: 'Matcha', icon: '🍵' },
    { id: 'coffee', label: 'Coffee', icon: '☕' },
    { id: 'food', label: 'Food Finds', icon: '🍰' },
    { id: 'favorites', label: 'Favorites', icon: '❤' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-cream/90 dark:bg-d-bg/90 backdrop-blur-md shadow-sm border-b border-border dark:border-d-border'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <button
          onClick={() => onPage('home')}
          className="flex items-center gap-2 group"
        >
          <span className="text-2xl">🌿</span>
          <span className="font-display font-bold text-lg text-ink dark:text-d-text tracking-tight group-hover:text-sage transition-colors">
            DVO Find Outs
          </span>
        </button>

        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((l) => (
            <button
              key={l.id}
              onClick={() => onPage(l.id)}
              className={`relative px-3 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                page === l.id
                  ? 'bg-sage text-white'
                  : 'text-ink-light dark:text-d-muted hover:text-sage dark:hover:text-sage hover:bg-sage-muted dark:hover:bg-d-surface'
              }`}
            >
              {l.id === 'favorites' && favCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-blush text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {favCount}
                </span>
              )}
              {l.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onDarkToggle}
            className="w-9 h-9 rounded-full flex items-center justify-center text-lg hover:bg-sage-muted dark:hover:bg-d-surface transition-colors"
            aria-label="Toggle dark mode"
          >
            {dark ? '☀️' : '🌙'}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-9 h-9 rounded-full flex items-center justify-center text-ink-light dark:text-d-muted hover:bg-sage-muted dark:hover:bg-d-surface transition-colors"
            aria-label="Menu"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <rect x="1" y="3.5" width="16" height="1.5" rx="0.75" fill="currentColor"/>
              <rect x="1" y="8.25" width="16" height="1.5" rx="0.75" fill="currentColor"/>
              <rect x="1" y="13" width="16" height="1.5" rx="0.75" fill="currentColor"/>
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-border dark:border-d-border bg-cream dark:bg-d-bg px-4 py-3 flex flex-col gap-1">
          {navLinks.map((l) => (
            <button
              key={l.id}
              onClick={() => { onPage(l.id); setMenuOpen(false); }}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors text-left ${
                page === l.id
                  ? 'bg-sage text-white'
                  : 'text-ink-light dark:text-d-muted hover:bg-sage-muted dark:hover:bg-d-surface'
              }`}
            >
              <span>{l.icon}</span>
              <span>{l.label}</span>
              {l.id === 'favorites' && favCount > 0 && (
                <span className="ml-auto bg-blush text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                  {favCount}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </header>
  );
}

// ─── Editor's Pick Banner ─────────────────────────────────────────────────────

function EditorsPick({
  place,
  isFavorite,
  onToggleFavorite,
  onPage,
}: {
  place: Place;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onPage: (p: Page) => void;
}) {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6">
      <div className="flex items-center gap-3 mb-4">
        <span className="text-amber font-display font-semibold text-sm tracking-wide uppercase">⭐ Editor&apos;s Pick This Week</span>
        <div className="h-px flex-1 bg-border dark:bg-d-border" />
      </div>
      <div className="rounded-2xl overflow-hidden border border-border dark:border-d-border polaroid-shadow bg-warm dark:bg-d-card grid md:grid-cols-[1fr_1.2fr] min-h-[280px]">
        <div className="relative overflow-hidden bg-sage-muted dark:bg-d-surface">
          <img
            src={place.image}
            alt={place.name}
            className="w-full h-full object-cover min-h-[220px]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>
        <div className="p-6 md:p-8 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-sm text-muted dark:text-d-muted mb-3">
              <span>{CATEGORY_META[place.category].icon} {CATEGORY_META[place.category].label}</span>
              <span>·</span>
              <span className="font-bold text-sage">{BUDGET_META[place.budget].symbol}</span>
              <span>·</span>
              <span>{place.hours}</span>
            </div>
            <h2 className="font-display font-bold text-3xl md:text-4xl text-ink dark:text-d-text mb-3 leading-tight">
              {place.name}
            </h2>
            <p className="text-ink-light dark:text-d-muted leading-relaxed mb-4">
              {place.description}
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
              {place.vibes.map((v) => {
                const meta = VIBE_META[v];
                return (
                  <span key={v} className="text-sm px-3 py-1 rounded-full bg-sage-muted dark:bg-d-surface text-sage-hover dark:text-sage-light font-medium">
                    {meta.icon} {meta.label}
                  </span>
                );
              })}
            </div>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => onToggleFavorite(place.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 border ${
                isFavorite
                  ? 'bg-blush-light dark:bg-[#3a2028] border-blush text-blush-hover dark:text-blush'
                  : 'border-border dark:border-d-border text-ink-light dark:text-d-muted hover:border-blush hover:text-blush'
              }`}
            >
              {isFavorite ? '♥ Saved' : '♡ Save'}
            </button>
            <button
              onClick={() => onPage(place.category as Page)}
              className="px-4 py-2.5 rounded-xl bg-sage hover:bg-sage-hover text-white font-semibold text-sm transition-colors"
            >
              See more like this →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────

function Hero({ onSearch, onRandom }: { onSearch: (v: string) => void; onRandom: () => void }) {
  const [val, setVal] = useState('');

  return (
    <section className="hero-pattern py-16 md:py-24 px-4 text-center">
      <p className="text-sm font-semibold tracking-widest text-sage dark:text-sage-light uppercase mb-4">
        🌿 Davao City
      </p>
      <h1 className="font-display font-bold text-4xl md:text-6xl text-ink dark:text-d-text leading-[1.1] mb-4 max-w-2xl mx-auto">
        Find your next<br />
        <em className="text-sage not-italic">cozy spot</em> in Davao
      </h1>
      <p className="text-ink-light dark:text-d-muted text-lg mb-10 max-w-lg mx-auto">
        Matcha cafés, hidden coffee shops, and little food gems — curated for people who take their aesthetics seriously.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
        <div className="relative flex-1">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted dark:text-d-muted pointer-events-none">🔍</span>
          <input
            type="text"
            value={val}
            onChange={(e) => {
              setVal(e.target.value);
              onSearch(e.target.value);
            }}
            placeholder="Search a place..."
            className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-border dark:border-d-border bg-warm/80 dark:bg-d-card/80 backdrop-blur-sm text-ink dark:text-d-text placeholder:text-muted dark:placeholder:text-d-muted focus:outline-none focus:ring-2 focus:ring-sage/40 transition shadow-sm"
          />
        </div>
        <button
          onClick={onRandom}
          className="px-5 py-3.5 rounded-xl bg-blush hover:bg-blush-hover text-white font-bold transition-colors shadow-sm shrink-0"
        >
          ✨ Surprise me
        </button>
      </div>
    </section>
  );
}

// ─── Random Modal ─────────────────────────────────────────────────────────────

function RandomModal({
  place,
  isFavorite,
  onToggleFavorite,
  onClose,
  onNext,
}: {
  place: Place;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
  onNext: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-warm dark:bg-d-card rounded-2xl polaroid-shadow w-full max-w-sm overflow-hidden border border-border dark:border-d-border">
        <div className="relative">
          <img src={place.image} alt={place.name} className="w-full h-48 object-cover" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 dark:bg-d-card/90 backdrop-blur-sm flex items-center justify-center text-ink-light dark:text-d-muted hover:text-ink dark:hover:text-d-text transition-colors text-lg"
          >
            ×
          </button>
          <div className="absolute top-3 left-3 bg-blush text-white text-xs font-bold px-2.5 py-1 rounded-full">
            ✨ Today&apos;s pick
          </div>
        </div>
        <div className="p-5">
          <div className="text-sm text-muted dark:text-d-muted mb-1">
            {CATEGORY_META[place.category].icon} {CATEGORY_META[place.category].label} · {BUDGET_META[place.budget].symbol} · {place.hours}
          </div>
          <h3 className="font-display font-bold text-2xl text-ink dark:text-d-text mb-2">{place.name}</h3>
          <p className="text-sm text-ink-light dark:text-d-muted leading-relaxed mb-4 line-clamp-2">{place.description}</p>
          <div className="flex flex-wrap gap-1.5 mb-5">
            {place.vibes.map((v) => (
              <span key={v} className="text-xs px-2 py-0.5 rounded-full bg-sage-muted dark:bg-d-surface text-sage-hover dark:text-sage-light font-medium">
                {VIBE_META[v].icon} {VIBE_META[v].label}
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => onToggleFavorite(place.id)}
              className={`flex-1 py-2.5 rounded-xl font-semibold text-sm border transition-all ${
                isFavorite
                  ? 'bg-blush-light dark:bg-[#3a2028] border-blush text-blush-hover dark:text-blush'
                  : 'border-border dark:border-d-border text-ink-light dark:text-d-muted hover:border-blush hover:text-blush'
              }`}
            >
              {isFavorite ? '♥ Saved' : '♡ Save'}
            </button>
            <button
              onClick={onNext}
              className="flex-1 py-2.5 rounded-xl bg-sage hover:bg-sage-hover text-white font-semibold text-sm transition-colors"
            >
              Try another →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Places Grid ─────────────────────────────────────────────────────────────

function PlacesGrid({
  places,
  favorites,
  onToggleFavorite,
}: {
  places: Place[];
  favorites: Set<string>;
  onToggleFavorite: (id: string) => void;
}) {
  if (places.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-4xl mb-3">🌿</p>
        <p className="font-display text-xl text-ink-light dark:text-d-muted">No spots found</p>
        <p className="text-sm text-muted dark:text-d-muted mt-1">Try a different search or filter</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {places.map((p) => (
        <PlaceCard
          key={p.id}
          place={p}
          isFavorite={favorites.has(p.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [dark, setDark] = useState(false);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');
  const [activeBudget, setActiveBudget] = useState<Budget | 'all'>('all');
  const [activeVibes, setActiveVibes] = useState<VibeTag[]>([]);
  const [favorites, setFavorites] = useState<Set<string>>(() => {
    try {
      const stored = localStorage.getItem('dvo-favorites');
      return stored ? new Set(JSON.parse(stored)) : new Set();
    } catch {
      return new Set();
    }
  });
  const [randomPlace, setRandomPlace] = useState<Place | null>(null);

  const editorsPick = PLACES.find((p) => p.editorsPick)!;

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      localStorage.setItem('dvo-favorites', JSON.stringify([...next]));
      return next;
    });
  };

  const handleRandom = () => {
    const pool = filteredPlaces.length > 0 ? filteredPlaces : PLACES;
    const idx = Math.floor(Math.random() * pool.length);
    setRandomPlace(pool[idx]);
  };

  const handleNextRandom = () => {
    const prev = randomPlace;
    let next = prev;
    while (next === prev && PLACES.length > 1) {
      next = PLACES[Math.floor(Math.random() * PLACES.length)];
    }
    setRandomPlace(next);
  };

  const navigateTo = (p: Page) => {
    setPage(p);
    setSearch('');
    setActiveVibes([]);
    setActiveBudget('all');
    if (p !== 'home' && p !== 'favorites') {
      setActiveCategory(p as Category);
    } else {
      setActiveCategory('all');
    }
    document.getElementById('scroll-root')?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const vibeToggle = (v: VibeTag) => {
    setActiveVibes((prev) =>
      prev.includes(v) ? prev.filter((x) => x !== v) : [...prev, v]
    );
  };

  const filteredPlaces = useMemo(() => {
    return PLACES.filter((p) => {
      if (page === 'favorites' && !favorites.has(p.id)) return false;
      if (activeCategory !== 'all' && p.category !== activeCategory) return false;
      if (activeBudget !== 'all' && p.budget !== activeBudget) return false;
      if (search && !p.name.toLowerCase().includes(search.toLowerCase())) return false;
      if (activeVibes.length > 0 && !activeVibes.every((v) => p.vibes.includes(v))) return false;
      return true;
    });
  }, [page, favorites, activeCategory, activeBudget, search, activeVibes]);

  const pageTitle: Record<Page, string> = {
    home: 'All Spots',
    matcha: '🍵 Matcha Spots',
    coffee: '☕ Coffee Shops',
    food: '🍰 Food Finds',
    favorites: '❤ Your Favorites',
  };

  return (
    <div
      id="scroll-root"
      className={`${dark ? 'dark' : ''} min-h-screen overflow-y-auto bg-cream dark:bg-d-bg text-ink dark:text-d-text font-sans`}
    >
      <Navbar
        page={page}
        onPage={navigateTo}
        dark={dark}
        onDarkToggle={() => setDark(!dark)}
        favCount={favorites.size}
      />

      {page === 'home' && (
        <>
          <Hero
            onSearch={(v) => { setSearch(v); }}
            onRandom={handleRandom}
          />
          <EditorsPick
            place={editorsPick}
            isFavorite={favorites.has(editorsPick.id)}
            onToggleFavorite={toggleFavorite}
            onPage={navigateTo}
          />
        </>
      )}

      <main className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">
        {page !== 'home' && (
          <div className="pt-8 pb-4">
            <h1 className="font-display font-bold text-3xl md:text-4xl text-ink dark:text-d-text">
              {pageTitle[page]}
            </h1>
            {page === 'favorites' && favorites.size === 0 && (
              <p className="text-ink-light dark:text-d-muted mt-1">
                Heart a place to save it here.
              </p>
            )}
          </div>
        )}

        {page === 'home' && (
          <div className="pt-2 pb-4">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="font-display font-semibold text-2xl text-ink dark:text-d-text">Browse All</h2>
              <div className="h-px flex-1 bg-border dark:bg-d-border" />
            </div>
          </div>
        )}

        <div className="mb-8">
          <FiltersBar
            search={search}
            onSearch={setSearch}
            activeCategory={activeCategory}
            onCategory={setActiveCategory}
            activeBudget={activeBudget}
            onBudget={setActiveBudget}
            activeVibes={activeVibes}
            onVibeToggle={vibeToggle}
            onRandom={handleRandom}
            resultCount={filteredPlaces.length}
          />
        </div>

        <PlacesGrid
          places={filteredPlaces}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
        />
      </main>

      <footer className="border-t border-border dark:border-d-border py-8 text-center">
        <p className="font-display italic text-muted dark:text-d-muted text-sm">
          Made with 🌿 for Davao&apos;s coziest corners
        </p>
      </footer>

      {randomPlace && (
        <RandomModal
          place={randomPlace}
          isFavorite={favorites.has(randomPlace.id)}
          onToggleFavorite={toggleFavorite}
          onClose={() => setRandomPlace(null)}
          onNext={handleNextRandom}
        />
      )}
    </div>
  );
}
