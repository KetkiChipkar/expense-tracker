import { getCategoryMeta } from '../utils/categoryMeta';
import { formatCompact, formatCurrency } from '../utils/format';
import { CURRENCY_SYMBOL } from '../utils/constants';

const RADIUS = 52;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function CategoryDonut({ stats, title = 'Spending by Category' }) {
  const { byCategory, expenses } = stats;

  // Each slice starts where the previous one ended
  const slices = byCategory.reduce((acc, row) => {
    const start = acc.length ? acc[acc.length - 1].end : 0;
    const length = (row.percent / 100) * CIRCUMFERENCE;
    acc.push({ ...row, start, end: start + length, length });
    return acc;
  }, []);
  const gap = slices.length > 1 ? 2 : 0;

  return (
    <section className="card category-card" aria-label={title}>
      <h2>{title}</h2>

      {slices.length === 0 ? (
        <p className="empty">Add an expense to see where your money goes.</p>
      ) : (
        <div className="donut-wrap">
          <svg className="donut" viewBox="0 0 140 140" role="img" aria-label={`Spending split across ${slices.length} categories`}>
            <circle className="donut-track" cx="70" cy="70" r={RADIUS} />
            {slices.map((s) => (
              <circle
                key={s.category}
                cx="70"
                cy="70"
                r={RADIUS}
                fill="none"
                stroke={getCategoryMeta(s.category).color}
                strokeWidth="18"
                strokeDasharray={`${Math.max(s.length - gap, 0.01)} ${CIRCUMFERENCE}`}
                strokeDashoffset={-s.start}
                transform="rotate(-90 70 70)"
              />
            ))}
            <text className="donut-label" x="70" y="64" textAnchor="middle">
              Spent
            </text>
            <text className="donut-value" x="70" y="84" textAnchor="middle">
              {CURRENCY_SYMBOL}
              {formatCompact(expenses)}
            </text>
          </svg>

          <ul className="legend">
            {slices.map((s) => (
              <li key={s.category}>
                <span className="legend-dot" style={{ background: getCategoryMeta(s.category).color }} />
                <span className="legend-name">{s.category}</span>
                <span className="legend-amount">{formatCurrency(s.total)}</span>
                <span className="legend-percent">{Math.round(s.percent)}%</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
