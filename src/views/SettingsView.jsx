import { Download, Trash2, Moon, Sun } from 'lucide-react';
import { toCSV, downloadFile } from '../utils/csv';
import { todayISO } from '../utils/format';

export default function SettingsView({ settings, onChange, transactions, onClear }) {
  const theme = settings.theme === 'light' ? 'light' : 'dark';

  const exportCSV = () =>
    downloadFile(`expense-tracker-${todayISO()}.csv`, toCSV(transactions), 'text/csv;charset=utf-8');

  return (
    <>
      <div className="page-head">
        <h1>Settings</h1>
        <p>Personalise the app. Everything is stored on this device.</p>
      </div>

      <div className="settings-grid">
        <section className="card">
          <h2>Profile</h2>
          <label className="setting-field">
            <span>Your name</span>
            <input
              type="text"
              maxLength={30}
              placeholder="e.g. Kavya"
              value={settings.name === 'K' ? '' : settings.name}
              onChange={(e) => onChange({ name: e.target.value || 'K' })}
            />
            <small>The first letter appears in the avatar at the top.</small>
          </label>
        </section>

        <section className="card">
          <h2>Appearance</h2>
          <div className="segmented" role="group" aria-label="Theme">
            <button
              type="button"
              className={theme === 'dark' ? 'active' : ''}
              aria-pressed={theme === 'dark'}
              onClick={() => onChange({ theme: 'dark' })}
            >
              <Moon size={16} aria-hidden="true" /> Dark
            </button>
            <button
              type="button"
              className={theme === 'light' ? 'active' : ''}
              aria-pressed={theme === 'light'}
              onClick={() => onChange({ theme: 'light' })}
            >
              <Sun size={16} aria-hidden="true" /> Light
            </button>
          </div>
        </section>

        <section className="card span-full">
          <h2>Your data</h2>
          <p className="setting-note">
            {transactions.length} transaction{transactions.length === 1 ? '' : 's'} saved in this
            browser. Clearing your browser data will remove them, so export a copy now and then.
          </p>
          <div className="form-actions wrap">
            <button type="button" className="btn" onClick={exportCSV} disabled={transactions.length === 0}>
              <Download size={16} aria-hidden="true" /> Export CSV
            </button>
            <button
              type="button"
              className="btn danger"
              onClick={onClear}
              disabled={transactions.length === 0}
            >
              <Trash2 size={16} aria-hidden="true" /> Clear all data
            </button>
          </div>
        </section>
      </div>
    </>
  );
}
