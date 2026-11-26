import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogOut, Check, Sun, Moon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTransactions } from '../context/TransactionContext';
import { useTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { CURRENCIES } from '../utils/constants';
import { validateProfileName } from '../utils/validation';

export default function Settings() {
  const { currentUser, updateProfileName, logout } = useAuth();
  const { currency, updateSettings } = useTransactions();
  const { theme, setTheme } = useTheme();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [displayName, setDisplayName] = useState(currentUser?.fullName || '');
  const [selectedCurrency, setSelectedCurrency] = useState(currency || 'PKR');
  const [nameError, setNameError] = useState('');

  useEffect(() => {
    setDisplayName(currentUser?.fullName || '');
  }, [currentUser?.fullName]);

  useEffect(() => {
    setSelectedCurrency(currency || 'PKR');
  }, [currency]);

  const handleSave = (e) => {
    e.preventDefault();
    const error = validateProfileName(displayName);
    if (error) {
      setNameError(error);
      return;
    }

    const nameResult = updateProfileName(displayName);
    if (!nameResult.ok) {
      showToast(nameResult.error || 'Failed to update profile.', 'error');
      return;
    }

    updateSettings({ currency: selectedCurrency });
    setNameError('');
    showToast('Settings saved successfully.', 'success');
  };

  const handleLogout = () => {
    logout();
    showToast('You have been logged out.', 'info');
    navigate('/login', { replace: true });
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Settings
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Manage your account profile, display currency, and day/night appearance
        </p>
      </div>

      <form
        onSubmit={handleSave}
        noValidate
        className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-6 shadow-[0_1px_2px_rgba(15,23,42,0.03)]"
      >
        <div>
          <label
            htmlFor="settings-email"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
          >
            Email Address
          </label>
          <input
            id="settings-email"
            type="email"
            value={currentUser?.email || ''}
            disabled
            readOnly
            className="w-full min-h-[42px] rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-500 dark:text-slate-400 cursor-not-allowed"
          />
          <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
            Account email used to sign in on this browser.
          </p>
        </div>

        <div>
          <label
            htmlFor="settings-name"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
          >
            Display Name
          </label>
          <input
            id="settings-name"
            type="text"
            value={displayName}
            onChange={(e) => {
              setDisplayName(e.target.value);
              if (nameError) setNameError('');
            }}
            placeholder="Your full name"
            className={`w-full min-h-[42px] rounded-lg border bg-white dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 ${
              nameError
                ? 'border-red-400 focus:border-red-500'
                : 'border-slate-200 dark:border-slate-700 focus:border-indigo-500'
            }`}
          />
          {nameError && (
            <p className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400">
              {nameError}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="settings-currency"
            className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
          >
            Currency
          </label>
          <select
            id="settings-currency"
            value={selectedCurrency}
            onChange={(e) => setSelectedCurrency(e.target.value)}
            className="w-full min-h-[42px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2 text-sm text-slate-900 dark:text-slate-100 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            {CURRENCIES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <span className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
            Appearance Mode
          </span>
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                theme === 'light'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Sun className="h-4 w-4 text-amber-500" aria-hidden="true" />
              <span>Day (Light)</span>
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
                theme === 'dark'
                  ? 'bg-slate-900 text-slate-100 shadow-sm'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
              }`}
            >
              <Moon className="h-4 w-4 text-indigo-400" aria-hidden="true" />
              <span>Night (Dark)</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-end pt-3 border-t border-slate-100 dark:border-slate-800">
          <button
            type="submit"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 px-5 py-2 text-sm font-medium text-white transition-colors whitespace-nowrap"
          >
            <Check className="h-4 w-4" aria-hidden="true" />
            <span>Save Settings</span>
          </button>
        </div>
      </form>

      <div className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Sign Out
          </h2>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            End your active session on this browser. Your saved records remain intact.
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-red-200 dark:border-red-900/60 bg-white dark:bg-slate-900 px-4 py-2 text-sm font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors whitespace-nowrap shrink-0"
        >
          <LogOut className="h-4 w-4" aria-hidden="true" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}
