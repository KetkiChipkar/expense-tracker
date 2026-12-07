import { todayISO } from './format';

// crypto.randomUUID() only exists on https/localhost, so testing on a phone via
// http://192.168.x.x would crash the app. This falls back safely.
export const makeId = () =>
  typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;

// Round to 2 decimals to avoid float errors like 0.1 + 0.2 = 0.30000000000000004
export const round2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100;

export const sumBy = (items) => round2(items.reduce((sum, t) => sum + Number(t.amount), 0));

// Keep only well-formed transactions so one bad record can never crash the UI
export const isValidTransaction = (t) =>
  t &&
  typeof t === 'object' &&
  typeof t.id === 'string' &&
  (t.type === 'income' || t.type === 'expense') &&
  Number.isFinite(Number(t.amount)) &&
  typeof t.category === 'string' &&
  typeof t.date === 'string';

// ---- Month helpers (keys look like "2026-12") ----
export const currentMonthKey = () => todayISO().slice(0, 7);

export const shiftMonth = (key, offset) => {
  const [y, m] = key.split('-').map(Number);
  const d = new Date(y, m - 1 + offset, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
};

// Last `count` month keys, oldest first, ending with the current month
export const lastMonthKeys = (count) => {
  const now = currentMonthKey();
  return Array.from({ length: count }, (_, i) => shiftMonth(now, i - (count - 1)));
};

export const percentChange = (current, previous) =>
  previous > 0 ? Math.round(((current - previous) / previous) * 100) : null;

// Does a transaction match what the user typed in the search box?
export const matchesSearch = (t, query) => {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return [t.description, t.category, t.type, String(t.amount)].some((field) =>
    String(field ?? '').toLowerCase().includes(q)
  );
};
