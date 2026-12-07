import { formatCompact, formatCurrency } from '../utils/format';

// Round the tallest bar up to a "nice" number (1, 2, 5 x 10^n) for a tidy axis
function niceMax(value) {
  if (value <= 0) return 1;
  const power = 10 ** Math.floor(Math.log10(value));
  const fraction = value / power;
  const nice = fraction <= 1 ? 1 : fraction <= 2 ? 2 : fraction <= 5 ? 5 : 10;
  return nice * power;
}

const TICKS = 4;

export default function MonthlyChart({ data }) {
  const max = niceMax(Math.max(...data.flatMap((m) => [m.income, m.expense])));
  const hasData = data.some((m) => m.income > 0 || m.expense > 0);
  const pct = (value) => (value / max) * 100;

  return (
    <section className="card monthly-card" aria-label="Income versus expenses by month">
      <div className="list-header">
        <h2>Income vs Expenses</h2>
        <ul className="chart-legend">
          <li>
            <span className="legend-dot income" /> Income
          </li>
          <li>
            <span className="legend-dot expense" /> Expenses
          </li>
        </ul>
      </div>

      {!hasData ? (
        <p className="empty">Add some transactions to see your monthly trend.</p>
      ) : (
        <div className="bar-chart" style={{ '--n': data.length }}>
          <div className="bc-axis" aria-hidden="true">
            {Array.from({ length: TICKS + 1 }, (_, i) => (
              <span key={i} style={{ bottom: `${(i / TICKS) * 100}%` }}>
                {formatCompact((max / TICKS) * i)}
              </span>
            ))}
          </div>

          <div className="bc-plot">
            {Array.from({ length: TICKS + 1 }, (_, i) => (
              <div key={i} className="bc-grid" style={{ bottom: `${(i / TICKS) * 100}%` }} />
            ))}
            {data.map((m) => (
              <div key={m.key} className="bc-col">
                <div
                  className="bc-bar income"
                  style={{ height: `${pct(m.income)}%` }}
                  title={`${m.label} income: ${formatCurrency(m.income)}`}
                />
                <div
                  className="bc-bar expense"
                  style={{ height: `${pct(m.expense)}%` }}
                  title={`${m.label} expenses: ${formatCurrency(m.expense)}`}
                />
              </div>
            ))}
          </div>

          <div className="bc-labels" aria-hidden="true">
            {data.map((m) => (
              <span key={m.key}>{m.label}</span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
