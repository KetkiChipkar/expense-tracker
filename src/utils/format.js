// Change 'en-IN' / 'INR' to suit your locale and currency
const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
});

const compact = new Intl.NumberFormat('en-IN', {
  notation: 'compact',
  maximumFractionDigits: 1,
});

export const formatCurrency = (amount) => currency.format(amount);
export const formatCompact = (amount) => compact.format(amount);

// "2026-12-05" -> local Date. `new Date('2026-12-05')` is parsed as UTC, which
// can show the previous day for users west of UTC, so build it in local time.
const parseLocalDate = (dateString) => {
  const [y, m, d] = String(dateString).split('-').map(Number);
  return new Date(y, m - 1, d);
};

export const formatDate = (dateString) =>
  parseLocalDate(dateString).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });

// "2026-12" -> "Dec"
export const monthLabel = (key) => {
  const [y, m] = key.split('-').map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString('en-IN', { month: 'short' });
};

// Today's date as YYYY-MM-DD in the user's local time zone
export const todayISO = () => {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
};
