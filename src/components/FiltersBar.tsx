import type { Category, Budget } from '../types';

interface FiltersBarProps {
  search: string;
  onSearch: (v: string) => void;
  activeCategory: Category | 'all';
  onCategory: (v: Category | 'all') => void;
  activeBudget: Budget | 'all';
  onBudget: (v: Budget | 'all') => void;
  onRandom: () => void;
  resultCount: number;
}

const categories: { value: Category | 'all'; label: string; icon: string }[] = [
  { value: 'all', label: 'All', icon: '✨' },
  { value: 'matcha', label: 'Matcha', icon: '🍵' },
  { value: 'coffee', label: 'Coffee', icon: '☕' },
  { value: 'food', label: 'Food', icon: '🍰' },
];

const budgets: { value: Budget | 'all'; label: string }[] = [
  { value: 'all', label: 'Any budget' },
  { value: 'under200', label: 'Under ₱200' },
  { value: '150-200', label: '₱150 – ₱200' },
  { value: '200-500', label: '₱200 – ₱500' },
  { value: '300', label: '₱300' },
  { value: '500plus', label: '₱500+' },
  { value: 'over500', label: 'Over ₱500' },
];

export default function FiltersBar({
  search, onSearch,
  activeCategory, onCategory,
  activeBudget, onBudget,
  onRandom,
  resultCount,
}: FiltersBarProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-3 flex-wrap items-center">
        <div className="relative flex-1 min-w-[200px]">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted dark:text-d-muted text-base pointer-events-none">
            🔍
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search a place..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border dark:border-d-border bg-warm dark:bg-d-surface text-ink dark:text-d-text placeholder:text-muted dark:placeholder:text-d-muted text-sm focus:outline-none focus:ring-2 focus:ring-sage/40 dark:focus:ring-sage/30 transition"
          />
        </div>

        <button
          onClick={onRandom}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blush hover:bg-blush-hover text-white font-semibold text-sm transition-colors duration-200 shrink-0"
        >
          ✨ Surprise me
        </button>
      </div>

      <div className="flex gap-2 flex-wrap">
        {categories.map((c) => (
          <button
            key={c.value}
            onClick={() => onCategory(c.value)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
              activeCategory === c.value
                ? 'bg-sage text-white shadow-sm'
                : 'bg-warm dark:bg-d-surface text-ink-light dark:text-d-muted border border-border dark:border-d-border hover:border-sage dark:hover:border-sage hover:text-sage'
            }`}
          >
            {c.icon} {c.label}
          </button>
        ))}

        <div className="w-px h-6 self-center bg-border dark:bg-d-border mx-1" />

        {budgets.map((b) => (
          <button
            key={b.value}
            onClick={() => onBudget(b.value)}
            className={`px-3.5 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
              activeBudget === b.value
                ? 'bg-sage text-white shadow-sm'
                : 'bg-warm dark:bg-d-surface text-ink-light dark:text-d-muted border border-border dark:border-d-border hover:border-sage dark:hover:border-sage hover:text-sage'
            }`}
          >
            {b.label}
          </button>
        ))}
      </div>

  

      <p className="text-xs text-muted dark:text-d-muted">
        Showing <span className="font-bold text-ink-light dark:text-d-text">{resultCount}</span> place{resultCount !== 1 ? 's' : ''}
      </p>
    </div>
  );
}
