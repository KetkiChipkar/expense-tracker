
import { useEffect, useRef, useState } from 'react';
import { Search, Moon, Sun } from 'lucide-react';
import Logo from './Logo';

const DEFAULT_AVATAR =
  'https://cdn-icons-png.flaticon.com/512/149/149071.png';

export default function Topbar({
  search,
  onSearch,
  theme,
  onToggleTheme,
  user,
  onLogout
}) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    const onClick = (e) => {
      if (!menuRef.current?.contains(e.target)) {
        setOpen(false);
      }
    };

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onKey);

    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <header className="topbar">

      <div className="topbar-brand">
        <Logo />
        <div>
          <p className="topbar-title">Expense Tracker</p>
          <p className="topbar-sub">
            Track your income and expenses
          </p>
        </div>
      </div>

      <label className="search">
        <Search size={18} aria-hidden="true" />

        <span className="sr-only">
          Search transactions
        </span>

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
          aria-label={
            theme === 'dark'
              ? 'Switch to light theme'
              : 'Switch to dark theme'
          }
        >
          {theme === 'dark'
            ? <Moon size={19} />
            : <Sun size={19} />
          }
        </button>

        {!user ? (

          <div className="nav-buttons" id="guestNav">
            <a className="login-btn" href="#login">
              Login
            </a>

            <a className="signup-btn" href="#signup">
              Signup
            </a>
          </div>

        ) : (

          <div
            className="user-nav"
            id="userNav"
            ref={menuRef}
          >

            <button
              type="button"
              id="profileBtn"
              aria-haspopup="menu"
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              <img
                src={user.photoURL || DEFAULT_AVATAR}
                className="navbar-avatar"
                alt="Profile"
                referrerPolicy="no-referrer"
              />

              <span>{user.name}</span> ▼
            </button>

            {open && (
              <div
                className="profile-dropdown"
                role="menu"
                onClick={() => setOpen(false)}
              >
                <a href="#profile" role="menuitem">
                  👤 My Profile
                </a>

                <a href="#settings" role="menuitem">
                  ⚙ Settings
                </a>

                <button
                  type="button"
                  role="menuitem"
                  onClick={onLogout}
                >
                  🚪 Logout
                </button>
              </div>
            )}

          </div>
        )}

      </div>
    </header>
  );
}
