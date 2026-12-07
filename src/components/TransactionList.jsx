import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../utils/constants';
import { getCategoryMeta } from '../utils/categoryMeta';
import { formatCurrency, formatDate } from '../utils/format';
import { matchesSearch } from '../utils/helpers';
import RowMenu from './RowMenu';

export default function TransactionList({
  transactions,
  search = '',
  filterType,
  filterCategory,
  onTypeChange,
  onCategoryChange,
  onEdit,
  onDelete,
  limit,
  onViewAll,
  title = 'Transaction History',
}) {
  const filtered = transactions
    .filter((t) => matchesSearch(t, search))
    .filter((t) => filterType === 'all' || t.type === filterType)
    // Category filtering applies to expenses only (income also has an "Other")
    .filter((t) => filterType !== 'expense' || filterCategory === 'all' || t.category === filterCategory)
    .sort((a, b) => b.date.localeCompare(a.date)); // newest first

  const visible = limit ? filtered.slice(0, limit) : filtered;
  const hidden = filtered.length - visible.length;

  return (
    <section className="card transaction-list">
      <div className="list-header">
        <h2>{title}</h2>

        <div className="filters">
          <label>
            <span className="sr-only">Filter by type</span>
            <select value={filterType} onChange={(e) => onTypeChange(e.target.value)}>
              <option value="all">All Transactions</option>
              <option value="income">Income only</option>
              <option value="expense">Expenses only</option>
            </select>
          </label>

          {filterType === 'expense' && (
            <label>
              <span className="sr-only">Filter expenses by category</span>
              <select value={filterCategory} onChange={(e) => onCategoryChange(e.target.value)}>
                <option value="all">All categories</option>
                {CATEGORIES.expense.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>
          )}
        </div>
      </div>

      {visible.length === 0 ? (
        <p className="empty">
          {transactions.length === 0
            ? 'No transactions yet. Add your first one!'
            : 'No transactions match your search or filter.'}
        </p>
      ) : (
        <>
          <p className="count" aria-live="polite">
            <span className="dot" aria-hidden="true" />
            Showing {visible.length} of {filtered.length}
          </p>

          <ul>
            {visible.map((t) => {
              const name = t.description || t.category;
              const { icon: Icon } = getCategoryMeta(t.category);
              return (
                <li key={t.id} className={`transaction-item ${t.type}`}>
                  <span className="tx-icon" aria-hidden="true">
                    <Icon size={19} />
                  </span>

                  <div className="transaction-info">
                    <strong>{name}</strong>
                    <span className="meta">
                      {formatDate(t.date)} · {t.category}
                    </span>
                  </div>

                  <span className={`amount ${t.type}`}>
                    {t.type === 'income' ? '+' : '-'}
                    {formatCurrency(t.amount)}
                  </span>

                  <RowMenu label={name} onEdit={() => onEdit(t)} onDelete={() => onDelete(t)} />
                </li>
              );
            })}
          </ul>

          {hidden > 0 && onViewAll && (
            <button type="button" className="link-btn" onClick={onViewAll}>
              View all {filtered.length} transactions <ArrowRight size={16} aria-hidden="true" />
            </button>
          )}
        </>
      )}
    </section>
  );
}
