import { Search, Moon, Sun } from 'lucide-react';
import Logo from './Logo';

export default function Topbar({ search, onSearch, theme, onToggleTheme, name }) {
  const initial = (name.trim()[0] || 'K').toUpperCase();

  return (
    <header className="topbar">
      <div className="topbar-brand">
        <Logo />
        <div>
          <p className="topbar-title">Expense Tracker</p>
          <p className="topbar-sub">Track your income and expenses</p>
        </div>
      </div>

      <label className="search">
        <Search size={18} aria-hidden="true" />
        <span className="sr-only">Search transactions</span>
        <input
          type="search"
          placeholder="Search transactions..."
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
      </label>

      <div className="topbar-actions">
        <button
          type="button"
          className="icon-btn round"
          onClick={onToggleTheme}
          aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
        >
          {theme === 'dark' ? <Moon size={19} /> : <Sun size={19} />}
        </button>
        <span className="avatar" title={name || 'You'} aria-hidden="true">
          {initial}
        </span>
      </div>
    </header>
  );
}
