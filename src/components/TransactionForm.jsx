import { useState } from 'react';
import { ArrowRight, Calendar, AlignLeft } from 'lucide-react';
import { CATEGORIES, CURRENCY_SYMBOL } from '../utils/constants';
import { getCategoryMeta } from '../utils/categoryMeta';
import { todayISO } from '../utils/format';

const MAX_AMOUNT = 1_000_000_000;

export default function TransactionForm({ onSubmit, editing, onCancel }) {
  const [form, setForm] = useState(
    editing ?? {
      type: 'expense',
      amount: '',
      category: CATEGORIES.expense[0],
      description: '',
      date: todayISO(),
    }
  );
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  // When the type changes, reset the category to a valid one for that type
  const setType = (type) => {
    setForm((f) => (f.type === type ? f : { ...f, type, category: CATEGORIES[type][0] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const amount = Number(form.amount);
    if (!form.amount || !Number.isFinite(amount) || amount <= 0) {
      return setError('Please enter an amount greater than 0.');
    }
    if (amount > MAX_AMOUNT) {
      return setError('That amount is too large.');
    }
    if (!form.date) {
      return setError('Please choose a date.');
    }

    setError('');
    onSubmit({
      type: form.type,
      amount: Math.round(amount * 100) / 100,
      category: form.category,
      description: form.description.trim(),
      date: form.date,
    });

    if (!editing) {
      setForm((f) => ({ ...f, amount: '', description: '' }));
    }
  };

  const CategoryIcon = getCategoryMeta(form.category).icon;

  return (
    <form className="transaction-form" onSubmit={handleSubmit} noValidate>
      <h2>{editing ? 'Edit Transaction' : 'Add Transaction'}</h2>

      <div className="segmented" role="group" aria-label="Transaction type">
        {['income', 'expense'].map((type) => (
          <button
            key={type}
            type="button"
            className={`${form.type === type ? 'active' : ''} ${type}`}
            aria-pressed={form.type === type}
            onClick={() => setType(type)}
          >
            {type === 'income' ? 'Income' : 'Expense'}
          </button>
        ))}
      </div>

      <div className="form-fields">
        <label className="field">
          <span className="sr-only">Amount</span>
          <span className="field-icon rupee" aria-hidden="true">
            {CURRENCY_SYMBOL}
          </span>
          <input
            type="number"
            name="amount"
            inputMode="decimal"
            min="0"
            step="0.01"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            autoFocus={Boolean(editing)}
          />
        </label>

        <label className="field">
          <span className="sr-only">Category</span>
          <span className="field-icon" aria-hidden="true">
            <CategoryIcon size={17} />
          </span>
          <select name="category" value={form.category} onChange={handleChange}>
            {CATEGORIES[form.type].map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="sr-only">Date</span>
          <span className="field-icon" aria-hidden="true">
            <Calendar size={17} />
          </span>
          <input type="date" name="date" value={form.date} onChange={handleChange} />
        </label>

        <label className="field">
          <span className="sr-only">Description</span>
          <span className="field-icon" aria-hidden="true">
            <AlignLeft size={17} />
          </span>
          <input
            type="text"
            name="description"
            maxLength={80}
            placeholder="Description (optional)"
            value={form.description}
            onChange={handleChange}
          />
        </label>
      </div>

      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}

      <div className="form-actions">
        <button type="submit" className="btn primary">
          {editing ? 'Save Changes' : 'Add Transaction'}
          <ArrowRight size={17} aria-hidden="true" />
        </button>
        {editing && (
          <button type="button" className="btn" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
