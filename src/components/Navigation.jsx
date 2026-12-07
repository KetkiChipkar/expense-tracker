import { NAV_ITEMS } from '../utils/nav';
import Logo from './Logo';

// Desktop: sidebar with brand + a small "Save more" card
export function Sidebar({ view, onNavigate }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <Logo />
        <span className="brand-name">
          Expense
          <br />
          Tracker
        </span>
      </div>

      <nav aria-label="Main">
        <ul className="nav-list">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <li key={id}>
              <button
                type="button"
                className={`nav-item ${view === id ? 'active' : ''}`}
                aria-current={view === id ? 'page' : undefined}
                onClick={() => onNavigate(id)}
              >
                <Icon size={19} aria-hidden="true" />
                {label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="promo">
        <div>
          <strong>Save More</strong>
          <p>Track your expenses smarter!</p>
        </div>
        <svg viewBox="0 0 64 44" width="64" height="44" aria-hidden="true">
          <rect x="4" y="26" width="10" height="16" rx="3" fill="#a78bfa" opacity="0.5" />
          <rect x="20" y="18" width="10" height="24" rx="3" fill="#a78bfa" opacity="0.7" />
          <rect x="36" y="10" width="10" height="32" rx="3" fill="#a78bfa" />
          <path
            d="M4 24 L22 14 L36 18 L58 4"
            fill="none"
            stroke="#c4b5fd"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M50 3 L59 3 L59 12" fill="none" stroke="#c4b5fd" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </aside>
  );
}

// Phones and tablets: tab bar fixed to the bottom of the screen
export function BottomNav({ view, onNavigate }) {
  return (
    <nav className="bottom-nav" aria-label="Main">
      {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          type="button"
          className={view === id ? 'active' : ''}
          aria-current={view === id ? 'page' : undefined}
          onClick={() => onNavigate(id)}
        >
          <Icon size={21} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
