import { TrendingUp } from 'lucide-react';
import { formatCurrency } from '../utils/format';

export default function Insights({ stats, extended = false }) {
  const rate = stats.savingsRate;
  const progress = rate === null ? 0 : Math.min(Math.max(rate, 0), 100);

  return (
    <section className="card insights" aria-label="Financial insights">
      <h2>Insights</h2>

      <div className="insight-tiles">
        <div className="tile">
          <span className="tile-icon" aria-hidden="true">
            <TrendingUp size={20} />
          </span>
          <div>
            <p className="tile-label">Top Spending</p>
            <p className="tile-value">{stats.topCategory?.category ?? '—'}</p>
          </div>
        </div>

        <div className="tile">
          <svg className="ring" viewBox="0 0 40 40" aria-hidden="true">
            <circle className="ring-track" cx="20" cy="20" r="16" />
            <circle
              className="ring-progress"
              cx="20"
              cy="20"
              r="16"
              pathLength="100"
              strokeDasharray={`${progress} 100`}
              transform="rotate(-90 20 20)"
            />
          </svg>
          <div>
            <p className="tile-label">Savings Rate</p>
            <p className={`tile-value ${rate !== null && rate < 0 ? 'negative' : ''}`}>
              {rate === null ? '—' : `${rate}%`}
            </p>
          </div>
        </div>
      </div>

      {extended && (
        <dl className="facts">
          <div>
            <dt>Largest expense</dt>
            <dd>
              {stats.largestExpense
                ? `${stats.largestExpense.description || stats.largestExpense.category} · ${formatCurrency(stats.largestExpense.amount)}`
                : '—'}
            </dd>
          </div>
          <div>
            <dt>Average expense</dt>
            <dd>{stats.averageExpense ? formatCurrency(stats.averageExpense) : '—'}</dd>
          </div>
          <div>
            <dt>Total transactions</dt>
            <dd>{stats.count}</dd>
          </div>
        </dl>
      )}
    </section>
  );
}
