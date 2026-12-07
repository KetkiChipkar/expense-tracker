import { CATEGORIES } from './constants';
import { monthLabel } from './format';
import {
  currentMonthKey,
  lastMonthKeys,
  percentChange,
  round2,
  shiftMonth,
  sumBy,
} from './helpers';

// Everything the dashboard needs, calculated in one place
export function computeStats(transactions) {
  const incomeTx = transactions.filter((t) => t.type === 'income');
  const expenseTx = transactions.filter((t) => t.type === 'expense');

  const income = sumBy(incomeTx);
  const expenses = sumBy(expenseTx);
  const balance = round2(income - expenses);

  const byCategory = CATEGORIES.expense
    .map((category) => ({
      category,
      total: sumBy(expenseTx.filter((t) => t.category === category)),
    }))
    .filter((row) => row.total > 0)
    .sort((a, b) => b.total - a.total)
    .map((row) => ({ ...row, percent: expenses > 0 ? (row.total / expenses) * 100 : 0 }));

  // Share of income kept (negative when spending more than earned)
  const savingsRate = income > 0 ? Math.round(((income - expenses) / income) * 100) : null;

  const monthTotals = (key) => {
    const inMonth = (t) => t.date.slice(0, 7) === key;
    return {
      income: sumBy(incomeTx.filter(inMonth)),
      expense: sumBy(expenseTx.filter(inMonth)),
    };
  };

  const nowKey = currentMonthKey();
  const thisMonth = monthTotals(nowKey);
  const lastMonth = monthTotals(shiftMonth(nowKey, -1));

  const monthly = lastMonthKeys(6).map((key) => ({
    key,
    label: monthLabel(key),
    ...monthTotals(key),
  }));

  const largestExpense = expenseTx.reduce(
    (max, t) => (Number(t.amount) > (max?.amount ?? 0) ? t : max),
    null
  );

  return {
    income,
    expenses,
    balance,
    byCategory,
    topCategory: byCategory[0] ?? null,
    savingsRate,
    incomeChange: percentChange(thisMonth.income, lastMonth.income),
    expenseChange: percentChange(thisMonth.expense, lastMonth.expense),
    monthly,
    largestExpense,
    averageExpense: expenseTx.length ? round2(expenses / expenseTx.length) : 0,
    count: transactions.length,
  };
}
