# Expense Tracker (Task 3)

A responsive personal finance dashboard built with React + Vite. All data is saved in the browser's Local Storage.

## Pages
- **Dashboard** – summary cards (income, expenses, balance), add-transaction form, recent history, insights and spending-by-category donut
- **Analytics** – income vs expenses for the last 6 months, insights, category breakdown
- **History** – every transaction, with search and filters
- **Settings** – your name (avatar letter), dark/light theme, export to CSV, clear all data

## Task requirements
- Responsive, user-friendly interface (sidebar on desktop, bottom tab bar on phones and tablets)
- Add income and expense transactions
- Transaction history with date and category
- Automatic total income, total expenses and current balance
- Data stored in Local Storage
- Edit and delete transactions (the ⋮ menu on every row)
- Category filter for expenses (choose *Expenses only*, then a category)
- Summary cards for the financial overview

## Run it
```bash
npm install
npm run dev
```
To test on your phone, run `npm run dev -- --host` and open the printed network address.

## Project structure
```
src/
  App.jsx                    state + wiring
  views/                     Dashboard, Analytics, HistoryView, SettingsView
  components/                Navigation, Topbar, SummaryCards, TransactionForm,
                             TransactionList, Insights, CategoryDonut, MonthlyChart,
                             RowMenu, Modal, ConfirmDialog
  hooks/                     useLocalStorage, useHashView
  utils/                     constants, formatting, helpers, stats, csv, categoryMeta, nav
```
Icons come from [lucide-react](https://lucide.dev).
