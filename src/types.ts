export type Category = 'matcha' | 'coffee' | 'food';
export type Budget = 'under200' | '200-500' | '500plus';
export type VibeTag = 'study' | 'sunset' | 'date' | 'aesthetic' | 'wifi' | 'outlets' | 'aircon';
export type Page = 'home' | 'matcha' | 'coffee' | 'food' | 'favorites';

export interface Place {
  id: string;
  name: string;
  category: Category;
  budget: Budget;
  hours: string;
  description: string;
  vibes: VibeTag[];
  image: string;
  editorsPick?: boolean;
}

export const VIBE_META: Record<VibeTag, { label: string; icon: string; color: string }> = {
  study: { label: 'Study Friendly', icon: '📚', color: 'sage' },
  wifi: { label: 'Has Wi-Fi', icon: '💻', color: 'sage' },
  outlets: { label: 'Has Outlets', icon: '🔌', color: 'sage' },
  aircon: { label: 'Air-conditioned', icon: '❄️', color: 'sage' },
  aesthetic: { label: 'Aesthetic', icon: '🌸', color: 'blush' },
  date: { label: 'Date Place', icon: '💕', color: 'blush' },
  sunset: { label: 'Sunset Spot', icon: '🌅', color: 'amber' },
};

export const CATEGORY_META: Record<Category, { label: string; icon: string }> = {
  matcha: { label: 'Matcha', icon: '🍵' },
  coffee: { label: 'Coffee', icon: '☕' },
  food: { label: 'Food Finds', icon: '🍰' },
};

export const BUDGET_META: Record<Budget, { label: string; symbol: string }> = {
  'under200': { label: 'Under ₱200', symbol: '₱' },
  '200-500': { label: '₱200 – ₱500', symbol: '₱₱' },
  '500plus': { label: '₱500+', symbol: '₱₱₱' },
};
