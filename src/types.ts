export type Category = 'matcha' | 'coffee' | 'food';

export type Budget =
  | 'under200'
  | '150-200'
  | '250'
  | '250-300'
  | '200-500'
  | '300'
  | '300plus'
  | '500plus'
  

export type Page = 'home' | 'matcha' | 'coffee' | 'food' | 'favorites';

export interface Branch {
  name: string;
  address: string;
  hours: string;
}

export interface Place {
  id: string;
  name: string;
  category: Category;
  budget: Budget;
  hours: string;
  description: string;
  image: string;
  address?: string;
  editorsPick?: boolean;
  branches?: Branch[];
}

export const CATEGORY_META: Record<
  Category,
  { label: string; icon: string }
> = {
  matcha: {
    label: 'Matcha',
    icon: '🍵',
  },
  coffee: {
    label: 'Coffee',
    icon: '☕',
  },
  food: {
    label: 'Food Finds',
    icon: '🍰',
  },
};

export const BUDGET_META: Record<
  Budget,
  { label: string; symbol: string }
> = {
  under200: {
    label: 'Under ₱200',
    symbol: '₱',
  },
  '200-500': {
    label: '₱200 – ₱500',
    symbol: '₱₱',
  },
  '300': {
    label: '₱300',
    symbol: '₱',
  },
  '300plus': {
    label: '₱300+',
    symbol: '₱₱',
  },
  '500plus': {
    label: '₱500+',
    symbol: '₱₱₱',
  },
  '150-200': {
    label: '₱150 – ₱200',
    symbol: '₱',
  },
  '250': {
    label: '₱250',
    symbol: '₱',
  },
  '250-300': {
    label: '₱250 – ₱300',
    symbol: '₱',
  },
};