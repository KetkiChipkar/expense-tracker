
import { useEffect, useMemo, useState } from 'react';

import useLocalStorage from './hooks/useLocalStorage';
import useHashView from './hooks/useHashView';
import useAuth from './hooks/useAuth';

import { Sidebar, BottomNav } from './components/Navigation';
import Topbar from './components/Topbar';
import Modal from './components/Modal';
import ConfirmDialog from './components/ConfirmDialog';
import TransactionForm from './components/TransactionForm';

import Dashboard from './views/Dashboard';
import Analytics from './views/Analytics';
import HistoryView from './views/HistoryView';
import SettingsView from './views/SettingsView';
import AuthView from './views/AuthView';
import ProfileView from './views/ProfileView';

import {
  DEFAULT_SETTINGS,
  SETTINGS_KEY,
  STORAGE_KEY
} from './utils/constants';

import { isValidTransaction, makeId } from './utils/helpers';
import { computeStats } from './utils/stats';
import { NAV_ITEMS } from './utils/nav';

import './App.css';

export default function App() {

  // Authentication
  const auth = useAuth();
  const { user, loading } = auth;

  // Application data
  const [transactions, setTransactions] = useLocalStorage(
    STORAGE_KEY,
    [],
    isValidTransaction
  );

  const [settings, setSettings] = useLocalStorage(
    SETTINGS_KEY,
    DEFAULT_SETTINGS
  );

  // Navigation
  const [view, setView] = useHashView();

  // Dashboard states
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const [editing, setEditing] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);

  const theme = settings.theme === 'light' ? 'light' : 'dark';

  const stats = useMemo(
    () => computeStats(transactions),
    [transactions]
  );

  // Redirect after authentication changes
  useEffect(() => {
    if (loading) return;

    if (user && ['login', 'signup', 'forgot'].includes(view)) {
      setView('dashboard');
    }

    if (!user && view === 'profile') {
      setView('login');
    }
  }, [user, loading, view]);

  // Apply theme
  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute(
        'content',
        theme === 'light' ? '#f4f5fb' : '#0a0a1a'
      );
  }, [theme]);

  // Update page title
  useEffect(() => {
    const label =
      NAV_ITEMS.find((item) => item.id === view)?.label ??
      'Expense Tracker';

    document.title = `${label} · Expense Tracker`;
  }, [view]);

  // Search
  const handleSearch = (value) => {
    setSearch(value);

    if (value && view !== 'dashboard' && view !== 'history') {
      setView('history');
    }
  };

  // Transaction handlers
  const handleTypeFilter = (type) => {
    setFilterType(type);
    setFilterCategory('all');
  };

  const handleAdd = (data) => {
    setTransactions((prev) => [
      { ...data, id: makeId() },
      ...prev
    ]);
  };

  const handleUpdate = (data) => {
    setTransactions((prev) =>
      prev.map((t) =>
        t.id === editing.id
          ? { ...data, id: editing.id }
          : t
      )
    );

    setEditing(null);
  };

  const confirmDelete = () => {
    if (pendingDelete === 'all') {
      setTransactions([]);
    } else {
      setTransactions((prev) =>
        prev.filter((t) => t.id !== pendingDelete.id)
      );
    }

    setPendingDelete(null);
  };

  // Props for transaction lists
  const listProps = {
    transactions,
    search,
    filterType,
    filterCategory,
    onTypeChange: handleTypeFilter,
    onCategoryChange: setFilterCategory,
    onEdit: setEditing,
    onDelete: setPendingDelete
  };

  // Authentication pages
  const isAuthPage = ['login', 'signup', 'forgot'].includes(view);

  if (loading) {
    return (
      <div className="auth-loading">
        Checking your account...
      </div>
    );
  }

  // Show authentication pages without dashboard navigation
  if (isAuthPage) {
    return (
      <AuthView
        mode={view}
        auth={auth}
      />
    );
  }

  return (
    <div className="shell">

      <Sidebar
        view={view}
        onNavigate={setView}
      />

      <div className="content">

        <Topbar
          search={search}
          onSearch={handleSearch}
          theme={theme}
          onToggleTheme={() =>
            setSettings((s) => ({
              ...s,
              theme: theme === 'dark' ? 'light' : 'dark'
            }))
          }
          user={user}
          onLogout={auth.logOut}
        />

        <main>

          {view === 'dashboard' && (
            <Dashboard
              stats={stats}
              onAdd={handleAdd}
              listProps={listProps}
              onViewAll={() => setView('history')}
            />
          )}

          {view === 'analytics' && (
            <Analytics stats={stats} />
          )}

          {view === 'history' && (
            <HistoryView listProps={listProps} />
          )}

          {view === 'settings' && (
            <SettingsView
              settings={settings}
              onChange={(patch) =>
                setSettings((s) => ({
                  ...s,
                  ...patch
                }))
              }
              transactions={transactions}
              onClear={() => setPendingDelete('all')}
            />
          )}

          {view === 'profile' && user && (
            <ProfileView
              user={user}
              auth={auth}
            />
          )}

        </main>
      </div>

      <BottomNav
        view={view}
        onNavigate={setView}
      />

      {editing && (
        <Modal
          label="Edit transaction"
          onClose={() => setEditing(null)}
        >
          <TransactionForm
            editing={editing}
            onSubmit={handleUpdate}
            onCancel={() => setEditing(null)}
          />
        </Modal>
      )}

      {pendingDelete && (
        <ConfirmDialog
          title={
            pendingDelete === 'all'
              ? 'Clear all data?'
              : 'Delete this transaction?'
          }
          message={
            pendingDelete === 'all'
              ? 'All of your transactions will be permanently removed from this device.'
              : `"${pendingDelete.description || pendingDelete.category}" will be permanently removed.`
          }
          confirmLabel={
            pendingDelete === 'all' ? 'Clear all' : 'Delete'
          }
          onConfirm={confirmDelete}
          onCancel={() => setPendingDelete(null)}
        />
      )}

    </div>
  );
}
