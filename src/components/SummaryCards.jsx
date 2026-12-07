import { ArrowUp, ShoppingCart, Scale } from 'lucide-react';
import { formatCurrency } from '../utils/format';

function Change({ value, goodWhenUp }) {
  if (value === null) return null;
  const up = value >= 0;
  const good = up === goodWhenUp;
  return (
    <span className={`chip ${good ? 'good' : 'bad'}`}>
      {up ? '↑' : '↓'} {Math.abs(value)}% <span className="chip-note">vs last month</span>
    </span>
  );
}

export default function SummaryCards({ stats }) {
  const cards = [
    {
      label: 'Total Income',
      value: stats.income,
      className: 'income',
      icon: ArrowUp,
      change: <Change value={stats.incomeChange} goodWhenUp />,
    },
    {
      label: 'Total Expenses',
      value: stats.expenses,
      className: 'expense',
      icon: ShoppingCart,
      change: <Change value={stats.expenseChange} goodWhenUp={false} />,
    },
    {
      label: 'Current Balance',
      value: stats.balance,
      className: stats.balance < 0 ? 'balance negative' : 'balance',
      icon: Scale,
      change: null,
    },
  ];

  return (
    <section className="summary-grid" aria-label="Financial overview">
      {cards.map(({ label, value, className, icon: Icon, change }) => (
        <div key={label} className={`summary-card ${className}`}>
          <span className="summary-icon" aria-hidden="true">
            <Icon size={22} />
          </span>
          <div className="summary-text">
            <p className="summary-label">{label}</p>
            <p className="summary-value">{formatCurrency(value)}</p>
            {change}
          </div>
        </div>
      ))}
    </section>
  );
}
