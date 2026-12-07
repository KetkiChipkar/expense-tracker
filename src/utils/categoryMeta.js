import {
  Utensils,
  Car,
  ShoppingBag,
  ReceiptText,
  HeartPulse,
  Clapperboard,
  Ellipsis,
  Briefcase,
  Laptop,
  Gift,
  CircleDollarSign,
} from 'lucide-react';

// One icon + one chart colour per category
const CATEGORY_META = {
  Food: { icon: Utensils, color: '#8b5cf6' },
  Transport: { icon: Car, color: '#38bdf8' },
  Shopping: { icon: ShoppingBag, color: '#f472b6' },
  Bills: { icon: ReceiptText, color: '#fbbf24' },
  Health: { icon: HeartPulse, color: '#34d399' },
  Entertainment: { icon: Clapperboard, color: '#fb923c' },
  Other: { icon: Ellipsis, color: '#94a3b8' },
  Salary: { icon: Briefcase, color: '#34d399' },
  Freelance: { icon: Laptop, color: '#38bdf8' },
  Gift: { icon: Gift, color: '#f472b6' },
};

const FALLBACK = { icon: CircleDollarSign, color: '#94a3b8' };

export const getCategoryMeta = (category) => CATEGORY_META[category] ?? FALLBACK;
