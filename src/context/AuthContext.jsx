import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  generateUniqueId,
  getCurrentUser,
  getUsers,
  saveCurrentUser,
  saveUsers,
} from '../utils/storage';

/**
 * SECURITY DISCLAIMER:
 * This authentication context uses browser LocalStorage strictly for
 * educational Software Construction demonstration. Storing passwords in
 * LocalStorage is NOT secure for production systems and does not provide
 * multi-device synchronization or server-verified sessions.
 */

const AuthContext = createContext(null);

function sanitizeSessionUser(userRecord) {
  return {
    id: userRecord.id,
    fullName: userRecord.fullName,
    email: userRecord.email,
    createdAt: userRecord.createdAt,
  };
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthReady, setIsAuthReady] = useState(false);

  useEffect(() => {
    const savedSession = getCurrentUser();
    if (savedSession) {
      const users = getUsers();
      const matched = users.find((u) => u.id === savedSession.id);
      if (matched) {
        const cleanUser = sanitizeSessionUser(matched);
        setCurrentUser(cleanUser);
        saveCurrentUser(cleanUser);
      } else {
        saveCurrentUser(null);
      }
    }
    setIsAuthReady(true);
  }, []);

  const register = useCallback(({ fullName, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const trimmedName = fullName.trim();
    const users = getUsers();

    const duplicate = users.find(
      (u) => typeof u.email === 'string' && u.email.toLowerCase() === normalizedEmail
    );

    if (duplicate) {
      return {
        ok: false,
        error: 'An account with this email address already exists.',
      };
    }

    const newUser = {
      id: generateUniqueId('usr'),
      fullName: trimmedName,
      email: normalizedEmail,
      // Educational browser-only demo storage; never store plaintext passwords in production
      password,
      createdAt: new Date().toISOString(),
    };

    const saved = saveUsers([...users, newUser]);
    if (!saved) {
      return {
        ok: false,
        error: 'Unable to save registration in browser storage.',
      };
    }

    return {
      ok: true,
      user: sanitizeSessionUser(newUser),
    };
  }, []);

  const login = useCallback(({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase();
    const users = getUsers();

    const matched = users.find(
      (u) =>
        typeof u.email === 'string' &&
        u.email.toLowerCase() === normalizedEmail &&
        u.password === password
    );

    if (!matched) {
      return {
        ok: false,
        error: 'Invalid email address or password.',
      };
    }

    const sessionUser = sanitizeSessionUser(matched);
    saveCurrentUser(sessionUser);
    setCurrentUser(sessionUser);

    return {
      ok: true,
      user: sessionUser,
    };
  }, []);

  const logout = useCallback(() => {
    saveCurrentUser(null);
    setCurrentUser(null);
  }, []);

  const updateProfileName = useCallback(
    (newName) => {
      if (!currentUser) {
        return { ok: false, error: 'No active user session.' };
      }
      const trimmed = newName.trim();
      const users = getUsers();
      const updatedUsers = users.map((u) =>
        u.id === currentUser.id ? { ...u, fullName: trimmed } : u
      );
      saveUsers(updatedUsers);

      const updatedSession = { ...currentUser, fullName: trimmed };
      saveCurrentUser(updatedSession);
      setCurrentUser(updatedSession);

      return { ok: true, user: updatedSession };
    },
    [currentUser]
  );

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        isAuthReady,
        isAuthenticated: Boolean(currentUser),
        register,
        login,
        logout,
        updateProfileName,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
