import { DEFAULT_SETTINGS, STORAGE_KEYS } from './constants';

/**
 * SECURITY NOTE (Educational Demonstration Only):
 * SpendSmart stores user accounts, session state, transactions, and settings
 * in browser LocalStorage. LocalStorage is NOT encrypted and is accessible to
 * client-side scripts, so this approach must NOT be used for production
 * authentication or multi-device account storage. It is implemented solely for
 * offline university Software Construction demonstration purposes.
 */

export function safeReadJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function safeWriteJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function safeRemoveKey(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage removal errors in restricted environments
  }
}

export function getUsers() {
  const users = safeReadJSON(STORAGE_KEYS.USERS, []);
  return Array.isArray(users) ? users : [];
}

export function saveUsers(users) {
  return safeWriteJSON(STORAGE_KEYS.USERS, Array.isArray(users) ? users : []);
}

export function getCurrentUser() {
  const user = safeReadJSON(STORAGE_KEYS.CURRENT_USER, null);
  if (!user || typeof user !== 'object' || !user.id || !user.email) {
    return null;
  }
  return user;
}

export function saveCurrentUser(user) {
  if (!user) {
    safeRemoveKey(STORAGE_KEYS.CURRENT_USER);
    return true;
  }
  return safeWriteJSON(STORAGE_KEYS.CURRENT_USER, user);
}

export function getAllTransactions() {
  const items = safeReadJSON(STORAGE_KEYS.TRANSACTIONS, []);
  if (!Array.isArray(items)) {
    return [];
  }
  return items.filter(
    (item) =>
      item &&
      typeof item === 'object' &&
      typeof item.id === 'string' &&
      typeof item.userId === 'string' &&
      (item.type === 'income' || item.type === 'expense') &&
      Number.isFinite(Number(item.amount))
  );
}

export function saveAllTransactions(transactions) {
  return safeWriteJSON(
    STORAGE_KEYS.TRANSACTIONS,
    Array.isArray(transactions) ? transactions : []
  );
}

export function getUserSettings(userId) {
  if (!userId) {
    return { ...DEFAULT_SETTINGS };
  }
  const allSettings = safeReadJSON(STORAGE_KEYS.SETTINGS, {});
  if (!allSettings || typeof allSettings !== 'object' || Array.isArray(allSettings)) {
    return { ...DEFAULT_SETTINGS };
  }
  const userSettings = allSettings[userId];
  if (!userSettings || typeof userSettings !== 'object') {
    return { ...DEFAULT_SETTINGS };
  }
  return {
    ...DEFAULT_SETTINGS,
    ...userSettings,
  };
}

export function saveUserSettings(userId, settings) {
  if (!userId) {
    return false;
  }
  const allSettings = safeReadJSON(STORAGE_KEYS.SETTINGS, {});
  const safeMap =
    allSettings && typeof allSettings === 'object' && !Array.isArray(allSettings)
      ? allSettings
      : {};
  safeMap[userId] = {
    ...DEFAULT_SETTINGS,
    ...settings,
  };
  return safeWriteJSON(STORAGE_KEYS.SETTINGS, safeMap);
}

export function generateUniqueId(prefix = 'id') {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}
