import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';
import { DEFAULT_SETTINGS } from '../utils/constants';
import { calculateTotals } from '../utils/calculations';
import {
  generateUniqueId,
  getAllTransactions,
  getUserSettings,
  saveAllTransactions,
  saveUserSettings,
} from '../utils/storage';

const TransactionContext = createContext(null);

export function TransactionProvider({ children }) {
  const { currentUser } = useAuth();
  const [transactions, setTransactions] = useState([]);
  const [settings, setSettings] = useState({ ...DEFAULT_SETTINGS });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!currentUser) {
      setTransactions([]);
      setSettings({ ...DEFAULT_SETTINGS });
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    const allTransactions = getAllTransactions();
    const userTransactions = allTransactions.filter(
      (tx) => tx.userId === currentUser.id
    );
    const userSettings = getUserSettings(currentUser.id);

    setTransactions(userTransactions);
    setSettings(userSettings);
    setIsLoading(false);
  }, [currentUser]);

  const addTransaction = useCallback(
    (payload) => {
      if (!currentUser) {
        return { ok: false, error: 'You must be logged in to add transactions.' };
      }

      const newTx = {
        id: generateUniqueId('tx'),
        userId: currentUser.id,
        type: payload.type,
        amount: Number(payload.amount),
        category: payload.category,
        description: payload.description.trim(),
        date: payload.date,
        createdAt: Date.now(),
      };

      const allTransactions = getAllTransactions();
      const updatedAll = [newTx, ...allTransactions];
      const saved = saveAllTransactions(updatedAll);
      if (!saved) {
        return { ok: false, error: 'Failed to save transaction to LocalStorage.' };
      }

      setTransactions((prev) => [newTx, ...prev]);
      return { ok: true, transaction: newTx };
    },
    [currentUser]
  );

  const deleteTransaction = useCallback(
    (txId) => {
      if (!currentUser) {
        return { ok: false, error: 'You must be logged in.' };
      }

      const allTransactions = getAllTransactions();
      const updatedAll = allTransactions.filter(
        (tx) => !(tx.id === txId && tx.userId === currentUser.id)
      );
      saveAllTransactions(updatedAll);

      setTransactions((prev) => prev.filter((tx) => tx.id !== txId));
      return { ok: true };
    },
    [currentUser]
  );

  const updateSettings = useCallback(
    (nextSettings) => {
      if (!currentUser) {
        return { ok: false, error: 'No active user session.' };
      }
      const merged = { ...settings, ...nextSettings };
      saveUserSettings(currentUser.id, merged);
      setSettings(merged);
      return { ok: true, settings: merged };
    },
    [currentUser, settings]
  );

  const totals = useMemo(() => calculateTotals(transactions), [transactions]);

  return (
    <TransactionContext.Provider
      value={{
        transactions,
        totals,
        settings,
        currency: settings.currency || 'PKR',
        isLoading,
        addTransaction,
        deleteTransaction,
        updateSettings,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
}

export function useTransactions() {
  const ctx = useContext(TransactionContext);
  if (!ctx) {
    throw new Error('useTransactions must be used within a TransactionProvider');
  }
  return ctx;
}
